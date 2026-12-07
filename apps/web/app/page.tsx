import { JewelleryShowcase } from "@/components/jewellery-showcase"
import { getClientConfig } from "@/config/client.config"

interface PageProps {
  searchParams: Promise<{ client?: string }>
}

export default async function Page({ searchParams }: PageProps) {
  const { client: clientParam } = await searchParams
  const client = getClientConfig(clientParam)

  return <JewelleryShowcase client={client} />
}
