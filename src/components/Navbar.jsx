import Logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="p-2 flex justify-between items-center bg-black/80">
        <article className="flex justify-center items-center gap-6 text-white">
            <img src={Logo} alt="logo" />
            <p className="font-orbitron text-xl font-medium">Events</p>
            <p className="font-orbitron text-xl font-medium">Programs</p>
            <p className="font-orbitron text-xl font-medium">Community</p>
            <p className="font-orbitron text-xl font-medium">Ranks</p>
        </article>

        <article className="flex justify-center items-center gap-4">
            <button className="font-roboto text-white uppercase px-4 py-1 border border-white rounded-md">Login</button>
            <button className="font-roboto text-white uppercase bg-red-500 px-4 py-1 rounded-md">Register now</button>
        </article>
    </nav>
  )
}

export default Navbar