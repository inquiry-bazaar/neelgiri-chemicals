
import BlogPage from "@/components/BlogPage"
import PageHero from "@/components/ui/PageHero";


export const revalidate = 60

export default function Blogs() {
  return (
    <main>
    <PageHero
            eyebrow="Who we are"
            title="About"
            highlight="Us"
            description="Delivering quality, driving innovation and building trust – chemical solutions for industry, supplied from New Delhi since 2004."
            bannerImage="/about_banner.png"
          />
      <BlogPage/>

     
    </main>
  )
}