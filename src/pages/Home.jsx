import Hero from '@/components/sections/Hero'
import Programme from '@/components/sections/Programme'
import Curriculum from '@/components/sections/Curriculum'
import Electives from '@/components/sections/Electives'
import Facility from '@/components/sections/Facility'
import Outcomes from '@/components/sections/Outcomes'
import Faq from '@/components/sections/Faq'
import CallToAction from '@/components/sections/CallToAction'

export default function Home() {
  return (
    <>
      <Hero />
      <Programme />
      <Curriculum />
      <Electives />
      <Facility />
      <Outcomes />
      <Faq />
      <CallToAction />
    </>
  )
}
