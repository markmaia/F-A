export interface Property {
  title: string
  description?: string
  location: string
  price: string
  propertyType?: string
  status?: string
  bedrooms?: number
  bathrooms?: number
  size?: string
  images?: { image_url: string }[]
}
