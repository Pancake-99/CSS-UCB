import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/siteData";

//navbar que replica el diseño oficial del capítulo ieee css
export default function Navbar() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	//detectar scroll pa' agregar sombra
	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<nav
			className={`fixed top-0 left-0 w-full z-50 transition-shadow duration-300 ${
				scrolled ? "shadow-lg shadow-black/20" : ""
			}`}
		>
			{/*barra principal*/}
			<div className="bg-navy">
				<div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-[56px]">
					{/*logo + marca*/}
					<a href="#inicio" className="flex items-center gap-3 shrink-0">
						{/*placeholder del logo ieee*/}
						<div className="h-10 rounded overflow-hidden">
							<img
								src="/navbar logo.png"
								alt="IEEE CSS Logo"
								className="w-full h-full"
							/>
						</div>
						<div className="flex items-center gap-0 font-body">
							<span className="text-white font-semibold text-sm tracking-tight">
								Control Systems Society
							</span>
							<span className="text-white/30 mx-2">|</span>
							<span className="text-white/70 text-sm font-medium">U.C.B.</span>
						</div>
					</a>

					{/*links centrales de navegación*/}
					<ul className="hidden lg:flex items-center gap-7">
						{navLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className="text-[13px] text-white/70 hover:text-white transition-colors duration-200 font-medium font-body"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>

					{/*links de la derecha*/}
					<div className="hidden lg:flex items-center gap-6">
						<a
							href="https://www.ieee.org/"
							className="text-[12px] text-white/50 hover:text-white/80 transition-colors font-medium font-body"
						>
							IEEE Internacional
						</a>
						<a
							href="https://ieeecss.org/"
							className="text-[12px] text-white/50 hover:text-white/80 transition-colors font-medium font-body"
						>
							CSS Internacional
						</a>
					</div>

					{/*botón hamburguesa*/}
					<button
						id="mobile-menu-toggle"
						className="lg:hidden text-white/70 hover:text-white transition-colors"
						onClick={() => setOpen(!open)}
						aria-label="Toggle menu"
					>
						{open ? <X size={22} /> : <Menu size={22} />}
					</button>
				</div>
			</div>

			{/*línea decorativa gradiente*/}
			<div className="h-[3px] bg-gradient-to-r from-blue via-green to-sage" />

			{/*menú mobile*/}
			<div
				className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-navy ${
					open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				<ul className="px-6 py-4 space-y-1 border-t border-white/5">
					{navLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className="block text-white/70 hover:text-white transition-colors py-2.5 text-sm font-medium font-body"
								onClick={() => setOpen(false)}
							>
								{link.label}
							</a>
						</li>
					))}
					<li className="pt-3 border-t border-white/5 mt-2">
						<a
							href="#"
							className="block text-white/50 hover:text-white/80 py-2 text-xs font-medium font-body"
						>
							IEEE Internacional
						</a>
						<a
							href="#"
							className="block text-white/50 hover:text-white/80 py-2 text-xs font-medium font-body"
						>
							CSS Internacional
						</a>
					</li>
				</ul>
			</div>
		</nav>
	);
}
