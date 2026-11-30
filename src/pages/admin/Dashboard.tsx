import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

// --- TYPES ---
// CHANGED: image_url -> url to match your database
type PropertyImage = { id?: string, url: string, is_cover: boolean }
type Property = { 
  id: string, title: string, slug: string, county: string, location: string, 
  description: string, amenities: string, type: string, listing_type: string,
  price: string, viewing_fee: number, status: string, bedrooms: number, 
  bathrooms: number, size: number, is_featured: boolean, created_at: string,
  property_images: PropertyImage[] 
}
type Inquiry = { id: string, name: string, email: string, message: string, created_at: string, status: string }
type Subscriber = { id: string, email: string, created_at: string }
type BlogPost = { id: string, title: string, category: string, excerpt: string, content: string, image_url: string, created_at: string }

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'overview' | 'properties' | 'inquiries' | 'subscribers' | 'blog'>('overview')
  
  // Data States
  const [properties, setProperties] = useState<Property[]>([])
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modals
  const [isPropModalOpen, setIsPropModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false)

  // Form States
  const [newProperty, setNewProperty] = useState({
    title: '', slug: '', county: '', location: '', type: 'Villa', description: '', amenities: '',
    listing_type: 'For Sale', price: '', viewing_fee: 0, status: 'Available',
    bedrooms: 0, bathrooms: 0, size: 0, is_featured: false
  })
  
  // Multiple Images State
  const [uploadedImages, setUploadedImages] = useState<PropertyImage[]>([])
  const [uploading, setUploading] = useState(false)

  const [newBlog, setNewBlog] = useState({ title: '', category: 'Market Insights', excerpt: '', content: '', image_url: '' })
  const [uploadingBlog, setUploadingBlog] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) navigate('/admin/login')
      else fetchData()
    }
    checkUser()
  }, [navigate])

  const fetchData = async () => {
    setLoading(true)
    const { data: propData } = await supabase.from('properties').select('*, property_images(*)').order('created_at', { ascending: false })
    if (propData) setProperties(propData)

    const { data: inqData } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false })
    if (inqData) setInquiries(inqData)

    const { data: subData } = await supabase.from('subscribers').select('*').order('created_at', { ascending: false })
    if (subData) setSubscribers(subData)

    const { data: blogData } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
    if (blogData) setBlogs(blogData)
    
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  // --- MULTIPLE IMAGE UPLOAD ---
  const handleImageUpload = async (files: FileList) => {
    setUploading(true)
    const newUploads: PropertyImage[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`

      const { error } = await supabase.storage.from('property-images').upload(fileName, file)
      if (error) {
        console.error('Upload error:', error)
        alert('Upload failed: ' + error.message)
      } else {
        const { data } = supabase.storage.from('property-images').getPublicUrl(fileName)
        newUploads.push({ url: data.publicUrl, is_cover: i === 0 && newUploads.length === 0 })
      }
    }
    
    setUploadedImages(prev => [...prev, ...newUploads])
    setUploading(false)
  }

  const setCoverImage = (index: number) => {
    const updated = uploadedImages.map((img, i) => ({ ...img, is_cover: i === index }))
    setUploadedImages(updated)
  }

  const removeImage = (index: number) => {
    const updated = uploadedImages.filter((_, i) => i !== index)
    if (uploadedImages[index].is_cover && updated.length > 0) {
      updated[0].is_cover = true
    }
    setUploadedImages(updated)
  }

  const openEditModal = (prop: Property) => {
    setEditingId(prop.id)
    setNewProperty({ 
      title: prop.title, slug: prop.slug, county: prop.county, location: prop.location, 
      type: prop.type, description: prop.description, amenities: prop.amenities, 
      listing_type: prop.listing_type, price: prop.price, viewing_fee: prop.viewing_fee, 
      status: prop.status, bedrooms: prop.bedrooms, bathrooms: prop.bathrooms, 
      size: prop.size, is_featured: prop.is_featured 
    })
    // CHANGED: Load existing images into the state so you can edit them
    setUploadedImages(prop.property_images || [])
    setIsPropModalOpen(true)
  }

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault()
    if (uploadedImages.length === 0) return alert("Please upload at least one image.")

    const payload = { 
        ...newProperty, 
        price: newProperty.price.toString(),
        size: Number(newProperty.size),
        bedrooms: Number(newProperty.bedrooms),
        bathrooms: Number(newProperty.bathrooms),
        viewing_fee: Number(newProperty.viewing_fee)
    }

    let propId = editingId
    if (editingId) {
      const { error } = await supabase.from('properties').update(payload).eq('id', editingId)
      if (error) return alert(error.message)
    } else {
      const { data: propData, error: propError } = await supabase
        .from('properties')
        .insert([payload])
        .select()
        .single()
      if (propError) return alert(propError.message)
      propId = propData.id
    }

    // CHANGED: Delete old images and re-insert so you can update the cover on edit
    if (editingId) {
      await supabase.from('property_images').delete().eq('property_id', propId)
    }

    const imagesToInsert = uploadedImages.map(img => ({
      property_id: propId,
      url: img.url, // CHANGED: uses 'url' instead of 'image_url'
      is_cover: img.is_cover
    }))
    const { error: imgError } = await supabase.from('property_images').insert(imagesToInsert)
    if (imgError) alert("Property saved, but images failed: " + imgError.message)

    setIsPropModalOpen(false)
    setEditingId(null)
    setNewProperty({ title: '', slug: '', county: '', location: '', type: 'Villa', description: '', amenities: '', listing_type: 'For Sale', price: '', viewing_fee: 0, status: 'Available', bedrooms: 0, bathrooms: 0, size: 0, is_featured: false })
    setUploadedImages([])
    fetchData()
    return
  }

  // --- BLOG LOGIC ---
  const uploadBlogImage = async (file: File) => {
    setUploadingBlog(true)
    const fileExt = file.name.split('.').pop()
    const fileName = `blog-${Math.random()}.${fileExt}`
    const { error } = await supabase.storage.from('property-images').upload(fileName, file)
    if (!error) {
      const { data } = supabase.storage.from('property-images').getPublicUrl(fileName)
      setNewBlog({ ...newBlog, image_url: data.publicUrl })
    }
    setUploadingBlog(false)
  }

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.from('blog_posts').insert([newBlog])
    if (!error) {
      setIsBlogModalOpen(false)
      setNewBlog({ title: '', category: 'Market Insights', excerpt: '', content: '', image_url: '' })
      fetchData()
    } else alert(error.message)
  }

  const handleDelete = async (table: string, id: string) => {
    if (!window.confirm('Are you sure you want to delete this?')) return
    await supabase.from(table).delete().eq('id', id)
    fetchData()
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col md:flex-row font-sans relative">
      
      {/* ADD/EDIT PROPERTY MODAL */}
      {isPropModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl my-10">
            <h2 className="font-serif text-2xl text-[#142D4E] mb-6">{editingId ? 'Edit Property' : 'Add New Property'}</h2>
            <form onSubmit={handleAddProperty} className="space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
                  <input required placeholder="e.g. The Karen Grove Residence" className="w-full border p-3 rounded-lg mt-1" 
                    value={newProperty.title} 
                    onChange={e => {
                      const title = e.target.value
                      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now()
                      setNewProperty({...newProperty, title, slug})
                    }} 
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">URL Slug (Auto)</label>
                  <input required className="w-full border p-3 rounded-lg mt-1 bg-gray-50 text-gray-500" value={newProperty.slug} onChange={e => setNewProperty({...newProperty, slug: e.target.value})} />
                </div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">County</label><input required className="w-full border p-3 rounded-lg mt-1" value={newProperty.county} onChange={e => setNewProperty({...newProperty, county: e.target.value})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Location / Area</label><input required className="w-full border p-3 rounded-lg mt-1" value={newProperty.location} onChange={e => setNewProperty({...newProperty, location: e.target.value})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Type</label><select className="w-full border p-3 rounded-lg mt-1" value={newProperty.type} onChange={e => setNewProperty({...newProperty, type: e.target.value})}><option>House</option><option>Villa</option><option>Apartment</option><option>Commercial</option><option>Land</option></select></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Listing Type</label><select className="w-full border p-3 rounded-lg mt-1" value={newProperty.listing_type} onChange={e => setNewProperty({...newProperty, listing_type: e.target.value})}><option>For Sale</option><option>For Rent</option><option>Short Stay</option></select></div>
              </div>

              <div><label className="text-xs font-bold text-gray-500 uppercase">Description</label><textarea required rows={3} className="w-full border p-3 rounded-lg mt-1" value={newProperty.description} onChange={e => setNewProperty({...newProperty, description: e.target.value})} /></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Amenities (comma separated)</label><input className="w-full border p-3 rounded-lg mt-1" placeholder="Pool, Garden, Borehole" value={newProperty.amenities} onChange={e => setNewProperty({...newProperty, amenities: e.target.value})} /></div>

              <div className="grid grid-cols-3 gap-4">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Bedrooms</label><input type="number" className="w-full border p-3 rounded-lg mt-1" value={newProperty.bedrooms} onChange={e => setNewProperty({...newProperty, bedrooms: parseInt(e.target.value) || 0})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Bathrooms</label><input type="number" className="w-full border p-3 rounded-lg mt-1" value={newProperty.bathrooms} onChange={e => setNewProperty({...newProperty, bathrooms: parseInt(e.target.value) || 0})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Size (m²)</label><input type="number" className="w-full border p-3 rounded-lg mt-1" value={newProperty.size} onChange={e => setNewProperty({...newProperty, size: parseInt(e.target.value) || 0})} /></div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Price (KES)</label><input required type="number" className="w-full border p-3 rounded-lg mt-1" value={newProperty.price} onChange={e => setNewProperty({...newProperty, price: e.target.value})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Viewing Fee</label><input type="number" className="w-full border p-3 rounded-lg mt-1" value={newProperty.viewing_fee} onChange={e => setNewProperty({...newProperty, viewing_fee: parseInt(e.target.value) || 0})} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Status</label><select className="w-full border p-3 rounded-lg mt-1" value={newProperty.status} onChange={e => setNewProperty({...newProperty, status: e.target.value})}><option>Available</option><option>Sold</option><option>Under Offer</option><option>Draft</option></select></div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#F7F5F0] rounded-lg">
                <input type="checkbox" className="w-5 h-5 accent-[#C6A15B]" checked={newProperty.is_featured} onChange={e => setNewProperty({...newProperty, is_featured: e.target.checked})} />
                <label className="text-sm font-semibold text-[#142D4E]">Feature this property on the homepage</label>
              </div>

              {/* MULTIPLE IMAGES UPLOAD */}
              <div className="border border-dashed border-gray-300 p-4 rounded-lg">
                <label className="text-sm text-gray-500 block mb-2">Property Images (Upload multiple)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#C6A15B]/20 file:text-[#142D4E] hover:file:bg-[#C6A15B]/30"
                />
                {uploading && <p className="text-xs text-[#C6A15B] mt-2">Uploading images...</p>}

                <div className="grid grid-cols-3 gap-3 mt-4">
                  {uploadedImages.map((img, index) => (
                    <div key={index} className={`relative rounded-lg overflow-hidden border-2 ${img.is_cover ? 'border-[#C6A15B]' : 'border-transparent'}`}>
                      <img src={img.url} className="w-full h-24 object-cover" alt="" />
                      <button 
                        type="button"
                        onClick={() => setCoverImage(index)}
                        className={`absolute top-1 left-1 text-[9px] px-2 py-1 rounded font-bold uppercase ${img.is_cover ? 'bg-[#C6A15B] text-white' : 'bg-black/50 text-white hover:bg-black/80'}`}
                      >
                        {img.is_cover ? 'Cover' : 'Set Cover'}
                      </button>
                      <button 
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-700"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsPropModalOpen(false)} className="flex-1 py-3 text-[#142D4E]/60 font-bold hover:bg-gray-100 rounded-lg">Cancel</button>
                <button type="submit" disabled={uploading} className="flex-1 py-3 bg-[#C6A15B] text-[#0A1628] font-bold rounded-lg hover:bg-[#b08d4f] disabled:opacity-50">Save Property</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD BLOG MODAL */}
      {isBlogModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <h2 className="font-serif text-2xl text-[#142D4E] mb-6">Write New Blog Post</h2>
            <form onSubmit={handleAddBlog} className="space-y-4">
              <input required placeholder="Article Title" className="w-full border p-3 rounded-lg" value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} />
              <select className="w-full border p-3 rounded-lg" value={newBlog.category} onChange={e => setNewBlog({...newBlog, category: e.target.value})}>
                <option>Market Insights</option><option>Buyer Guides</option><option>Diaspora</option><option>Lifestyle</option>
              </select>
              <div className="border border-dashed border-gray-300 p-4 rounded-lg text-center">
                <label className="text-sm text-gray-500 block mb-2">Cover Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) uploadBlogImage(file)
                  }}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#C6A15B]/20 file:text-[#142D4E] hover:file:bg-[#C6A15B]/30"
                />
                {uploadingBlog && <p className="text-xs text-[#C6A15B] mt-2">Uploading...</p>}
                {newBlog.image_url && !uploadingBlog && (
                  <img src={newBlog.image_url} alt="Preview" className="mt-4 w-full h-32 object-cover rounded-lg" />
                )}
              </div>
              <textarea required placeholder="Short Excerpt" rows={2} className="w-full border p-3 rounded-lg" value={newBlog.excerpt} onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})} />
              <textarea required placeholder="Full Article Content..." rows={5} className="w-full border p-3 rounded-lg" value={newBlog.content} onChange={e => setNewBlog({...newBlog, content: e.target.value})} />
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsBlogModalOpen(false)} className="flex-1 py-3 text-[#142D4E]/60 font-bold hover:bg-gray-100 rounded-lg">Cancel</button>
                <button type="submit" disabled={uploadingBlog} className="flex-1 py-3 bg-[#C6A15B] text-[#0A1628] font-bold rounded-lg hover:bg-[#b08d4f] disabled:opacity-50">Publish Post</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-[#0A1628] text-white flex flex-col shrink-0">
        <div className="p-8 border-b border-white/10">
          <Link to="/" className="font-serif text-2xl text-white tracking-wide">
            F<span className="text-[#C6A15B]">&</span>A <span className="text-[10px] uppercase tracking-widest text-[#C6A15B] block mt-1">Admin</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {['overview', 'properties', 'inquiries', 'subscribers', 'blog'].map((item) => (
            <button
              key={item}
              onClick={() => setTab(item as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium capitalize
                ${tab === item ? 'bg-[#C6A15B] text-[#0A1628]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/40 hover:text-white transition-colors">
            Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 md:p-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="font-serif text-3xl text-[#142D4E] capitalize">{tab}</h1>
            <p className="text-sm text-[#142D4E]/50 mt-1">Manage your website data here.</p>
          </div>
          
          {tab === 'properties' && (
            <button onClick={() => {
              setEditingId(null)
              setNewProperty({ title: '', slug: '', county: '', location: '', type: 'Villa', description: '', amenities: '', listing_type: 'For Sale', price: '', viewing_fee: 0, status: 'Available', bedrooms: 0, bathrooms: 0, size: 0, is_featured: false })
              setUploadedImages([])
              setIsPropModalOpen(true)
            }} className="bg-[#142D4E] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#C6A15B] transition-colors">
              + Add Property
            </button>
          )}
          {tab === 'blog' && (
            <button onClick={() => setIsBlogModalOpen(true)} className="bg-[#142D4E] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#C6A15B] transition-colors">
              + Write Article
            </button>
          )}
        </header>

        {loading ? (
          <div className="text-center py-20 text-[#142D4E]/50">Loading...</div>
        ) : (
          <>
            {tab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#142D4E]/5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-2">Properties</p>
                  <p className="font-serif text-3xl text-[#142D4E]">{properties.length}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#142D4E]/5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-2">Inquiries</p>
                  <p className="font-serif text-3xl text-[#142D4E]">{inquiries.length}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#142D4E]/5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-2">Subscribers</p>
                  <p className="font-serif text-3xl text-[#142D4E]">{subscribers.length}</p>
                </div>
              </div>
            )}

            {tab === 'properties' && (
              <div className="bg-white rounded-2xl border border-[#142D4E]/5 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-[#F7F5F0] text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold">
                    <tr>
                      <th className="px-6 py-4">Property</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#142D4E]/5">
                    {properties.map((prop) => {
                      const cover = prop.property_images?.find(img => img.is_cover)?.url || prop.property_images?.[0]?.url || undefined
                      return (
                        <tr key={prop.id}>
                          <td className="px-6 py-4 flex items-center gap-3">
                            <img src={cover} className="w-10 h-10 rounded object-cover" alt="" />
                            <span className="font-semibold text-[#142D4E]">{prop.title}</span>
                          </td>
                          <td className="px-6 py-4 text-sm">KSh {parseInt(prop.price).toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${prop.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{prop.status}</span>
                          </td>
                          <td className="px-6 py-4">
                            {/* CHANGED: using openEditModal */}
                            <button onClick={() => openEditModal(prop)} className="text-blue-600 hover:underline text-sm mr-2">Edit</button>
                            <button onClick={() => handleDelete('properties', prop.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'inquiries' && (
              <div className="bg-white rounded-2xl border border-[#142D4E]/5 shadow-sm p-6 space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-xl border border-[#142D4E]/10">
                    <p className="font-semibold text-[#142D4E]">{inq.name}</p>
                    <p className="text-sm text-[#142D4E]/50">{inq.email}</p>
                    <p className="text-sm mt-2">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'subscribers' && (
              <div className="bg-white rounded-2xl border border-[#142D4E]/5 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-[#F7F5F0] text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold">
                    <tr>
                      <th className="px-6 py-4">Email Address</th>
                      <th className="px-6 py-4">Date Joined</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#142D4E]/5">
                    {subscribers.map((sub) => (
                      <tr key={sub.id}>
                        <td className="px-6 py-4 font-semibold text-[#142D4E]">{sub.email}</td>
                        <td className="px-6 py-4 text-sm text-[#142D4E]/60">{new Date(sub.created_at).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <button onClick={() => handleDelete('subscribers', sub.id)} className="text-red-500 hover:underline text-sm">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'blog' && (
              <div className="bg-white rounded-2xl border border-[#142D4E]/5 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-[#F7F5F0] text-[10px] uppercase tracking-widest text-[#142D4E]/50 font-bold">
                    <tr>
                      <th className="px-6 py-4">Article</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#142D4E]/5">
                    {blogs.map((blog) => (
                      <tr key={blog.id}>
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img src={blog.image_url} className="w-10 h-10 rounded object-cover" alt="" />
                          <span className="font-semibold text-[#142D4E]">{blog.title}</span>
                        </td>
                        <td className="px-6 py-4 text-sm">{blog.category}</td>
                        <td className="px-6 py-4">
                          <button onClick={() => handleDelete('blog_posts', blog.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}