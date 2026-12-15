export interface PortfolioProject {
  id: string
  clientName: string
  clientType: string
  quantity: number
  motif: string
  colors: string[]
  material: string
  description: string
  image: string
  tags: string[]
}

// Portfolio projects are loaded from the CMS database.
export const portfolioProjects: PortfolioProject[] = []
