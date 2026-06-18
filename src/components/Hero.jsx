import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative flex justify-start items-center bg-black/90 text-white -z-20">
      <article className="flex flex-col justify-center items-start gap-4 h-96 w-1/2 p-20">
        <h1 className="uppercase font-orbitron text-4xl">India's ultimate robotics arena</h1>

        <p className="font-roboto">Build.Compete.Rank.The National Ecosystem for Robotics Arena</p>

        <div className="flex justify-start items-center gap-4">
          <button className="font-roboto uppercase bg-red-500 px-4 py-1 rounded-md">Create account</button>
          <button className="font-roboto uppercase px-4 py-1 border border-white rounded-md">Explore events</button>
        </div>
      </article>

      <img src={hero} alt="hero" className="h-96 absolute right-0 top-0 -z-10" />
    </section>
  )
}

export default Hero