import ProjectsCarousel from '../../components/ui/ProjectCarousel/ProjectCarousel'

export default function Work() {
  return <div className='py-12 container border-b border-black/10 dark:border-white/10 scroll-mt-20' id='work'>
      <div className='text-black dark:text-white text-3xl md:text-4xl font-nunito font-bold'>My Work</div>
    <ProjectsCarousel/>
  </div>
}
