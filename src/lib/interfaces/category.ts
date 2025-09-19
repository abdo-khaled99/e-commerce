import { IMetadata } from "./metadata"

export interface ICategory{
    _id: string,
    name: string,
    slug: string,
    image: string,
    createdAt: string,
    updatedAt: string
}

export interface ICategoryResponse{
  results: number
  metadata: IMetadata
  data: ICategory[]
}



