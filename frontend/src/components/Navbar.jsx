import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { navLinks } from "../data/siteData";

//navbar que replica el diseño oficial del capítulo ieee css
export default function Navbar() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	//submenú abierto dentro del menú mobile
	const [openSub, setOpenSub] = useState(null);

	//detectar scroll pa' agregar sombra
	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	//cerrar todo cuando se cierra el menú mobile
	const closeMobile = () => {
		setOpen(false);
		setOpenSub(null);
	};

	return (
		<nav
			className={`fixed top-0 left-0 w-full z-50 transition-shadow duration-300 ${
				scrolled ? "shadow-md shadow-black/5" : ""
			}`}
		>
			{/*barra principal*/}
			<div className="bg-white">
				<div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-[56px]">
					{/*logo + marca*/}
					<a href="#inicio" className="flex items-center gap-2 sm:gap-3 min-w-0">
						{/*width/height explícitos: safari no resuelve un w-full contra un
						  contenedor de ancho indefinido y estiraba el logo a sus 583px*/}
						<img
							src={`${import.meta.env.BASE_URL}navbar-logo.png`}
							alt="IEEE CSS Logo"
							width="583"
							height="361"
							className="h-9 sm:h-10 w-auto shrink-0 object-contain"
						/>
						<div className="flex items-center min-w-0 font-body">
							{/*en pantallas angostas va solo la sigla: el nombre completo
							  no cabe y empujaba la hamburguesa fuera del viewport*/}
							<span className="text-navy font-semibold text-sm tracking-tight truncate">
								<span className="sm:hidden">CSS</span>
								<span className="hidden sm:inline">Control Systems Society</span>
							</span>
							<span className="text-navy/30 mx-2 shrink-0">|</span>
							<span className="text-navy text-sm font-medium shrink-0">U.C.B.</span>
						</div>
					</a>

					{/*links centrales de navegación*/}
					<ul className="hidden lg:flex items-center gap-7">
						{navLinks.map((link) =>
							link.items ? (
								<li key={link.label}>
									<NavDropdown label={link.label} items={link.items} />
								</li>
							) : (
								<li key={link.label}>
									<a
										href={link.href}
										className="text-[13px] text-navy/70 hover:text-navy transition-colors duration-200 font-medium font-body"
									>
										{link.label}
									</a>
								</li>
							)
						)}
					</ul>

					{/*links de la derecha*/}
					<div className="hidden lg:flex items-center gap-6">
						<a
							href="https://www.ieee.org/"
							className="text-[12px] text-navy/50 hover:text-navy/80 transition-colors font-medium font-body"
						>
							IEEE Internacional
						</a>
						<a
							href="https://ieeecss.org/"
							className="text-[12px] text-navy/50 hover:text-navy/80 transition-colors font-medium font-body"
						>
							CSS Internacional
						</a>
					</div>

					{/*botón hamburguesa*/}
					<button
						id="mobile-menu-toggle"
						className="lg:hidden shrink-0 text-navy/70 hover:text-navy transition-colors"
						onClick={() => (open ? closeMobile() : setOpen(true))}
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
				className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white ${
					open ? "max-h-[640px] opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				<ul className="px-6 py-4 space-y-1 border-t border-navy/10">
					{navLinks.map((link) =>
						link.items ? (
							<li key={link.label}>
								{/*acordeón pa' los simuladores, con el mismo acento verde*/}
								<button
									className={`w-full flex items-center justify-between rounded-full border px-4 py-2 my-1 text-navy text-sm font-semibold font-body transition-all duration-200 ${
										openSub === link.label
											? "border-green bg-green/15"
											: "border-green/40 bg-green/5"
									}`}
									onClick={() =>
										setOpenSub(openSub === link.label ? null : link.label)
									}
									aria-expanded={openSub === link.label}
								>
									{link.label}
									<ChevronDown
										size={15}
										className={`text-green transition-transform duration-300 ${
											openSub === link.label ? "rotate-180" : ""
										}`}
									/>
								</button>
								<div
									className={`overflow-hidden transition-all duration-300 ease-in-out ${
										openSub === link.label
											? "max-h-96 opacity-100"
											: "max-h-0 opacity-0"
									}`}
								>
									<ul className="pl-3 border-l-2 border-green/30 ml-1 my-1 space-y-1">
										{link.items.map((item) => (
											<li key={item.href}>
												<a
													href={item.href}
													target="_blank"
													rel="noopener noreferrer"
													className="flex items-center gap-1.5 text-navy/60 hover:text-navy transition-colors py-2 text-[13px] font-medium font-body"
													onClick={closeMobile}
												>
													{item.label}
													<ExternalLink size={11} className="text-navy/30" />
												</a>
											</li>
										))}
									</ul>
								</div>
							</li>
						) : (
							<li key={link.label}>
								<a
									href={link.href}
									className="block text-navy/70 hover:text-navy transition-colors py-2.5 text-sm font-medium font-body"
									onClick={closeMobile}
								>
									{link.label}
								</a>
							</li>
						)
					)}
					<li className="pt-3 border-t border-navy/10 mt-2">
						<a
							href="https://www.ieee.org/"
							target="_blank"
							rel="noopener noreferrer"
							className="block text-navy/50 hover:text-navy/80 py-2 text-xs font-medium font-body"
						>
							IEEE Internacional
						</a>
						<a
							href="https://ieeecss.org/"
							target="_blank"
							rel="noopener noreferrer"
							className="block text-navy/50 hover:text-navy/80 py-2 text-xs font-medium font-body"
						>
							CSS Internacional
						</a>
					</li>
				</ul>
			</div>
		</nav>
	);
}

//dropdown de escritorio que se abre al pasar el mouse o con click/teclado
function NavDropdown({ label, items }) {
	const [open, setOpen] = useState(false);
	const wrapperRef = useRef(null);
	const closeTimer = useRef(null);

	//cerrar al hacer click afuera o con escape
	useEffect(() => {
		const handleClickOutside = (e) => {
			if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
				setOpen(false);
			}
		};
		const handleKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleKey);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleKey);
			clearTimeout(closeTimer.current);
		};
	}, []);

	//en touch (ipad) el mouseenter de safari dispara junto con el click, así que
	//el panel se abría y el click lo volvía a cerrar: solo enganchamos hover si
	//el dispositivo realmente puede hacer hover
	const canHover = useRef(false);
	useEffect(() => {
		canHover.current = window.matchMedia?.("(hover: hover)").matches ?? false;
	}, []);

	//pequeño delay al salir pa' que no se cierre entre el botón y el panel
	const handleEnter = () => {
		if (!canHover.current) return;
		clearTimeout(closeTimer.current);
		setOpen(true);
	};
	const handleLeave = () => {
		if (!canHover.current) return;
		closeTimer.current = setTimeout(() => setOpen(false), 120);
	};

	return (
		<div
			ref={wrapperRef}
			className="relative"
			onMouseEnter={handleEnter}
			onMouseLeave={handleLeave}
		>
			{/*pill con acento verde pa' que resalte sobre los links normales*/}
			<button
				className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] text-navy font-semibold font-body transition-all duration-200 ${
					open
						? "border-green bg-green/15"
						: "border-green/40 bg-green/5 hover:border-green hover:bg-green/10"
				}`}
				onClick={() => setOpen(!open)}
				aria-expanded={open}
				aria-haspopup="true"
			>
				{label}
				<ChevronDown
					size={14}
					className={`text-green transition-transform duration-300 ${
						open ? "rotate-180" : ""
					}`}
				/>
			</button>

			{/*panel flotante*/}
			<div
				className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-200 ${
					open
						? "opacity-100 visible translate-y-0"
						: "opacity-0 invisible -translate-y-1 pointer-events-none"
				}`}
			>
				<div className="w-[280px] bg-white rounded-xl overflow-hidden border border-navy/10 shadow-[0_12px_40px_rgba(31,42,68,0.12)]">
					{/*misma línea gradiente de la barra*/}
					<div className="h-[3px] bg-gradient-to-r from-blue via-green to-sage" />
					<ul className="p-2">
						{items.map((item) => (
							<li key={item.href}>
								<a
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex gap-2.5 rounded-lg px-3 py-2.5 hover:bg-ice transition-colors duration-200"
									onClick={() => setOpen(false)}
								>
									<span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-green shrink-0" />
									<span className="min-w-0">
										<span className="flex items-center gap-1.5 text-[13px] font-medium text-navy font-body">
											{item.label}
											<ExternalLink
												size={11}
												className="text-navy/30 group-hover:text-green transition-colors"
											/>
										</span>
										{item.description && (
											<span className="block mt-0.5 text-[11px] leading-[1.6] text-navy/50 font-body font-light">
												{item.description}
											</span>
										)}
									</span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
