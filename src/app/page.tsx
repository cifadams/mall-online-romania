import { MallEntrance } from '@/components/mall/MallEntrance'
import { MallMap } from '@/components/mall/MallMap'
import { MallStats } from '@/components/mall/MallStats'
import { FeaturedStores } from '@/components/mall/FeaturedStores'
import { MallNews } from '@/components/mall/MallNews'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <MallEntrance />
      <MallMap />
      <MallStats />
      <FeaturedStores />
      <MallNews />
      <Footer />
    </div>
  )
}
