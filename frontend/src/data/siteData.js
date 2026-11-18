//datos del sitio pa' mantener todo centralizado

//simuladores interactivos que viven fuera del sitio (se abren en otra pestaña)
export const simulatorLinks = [
	{
		label: "Tanque de agua",
		description: "Control de nivel de líquido en un tanque.",
		href: "https://water-tank-six.vercel.app/",
	},
	{
		label: "Bola y viga",
		description: "Equilibra una bola sobre una viga inclinable.",
		href: "https://control-sim2-rfnj.vercel.app/ball-beam/",
	},
	{
		label: "Aterrizaje de cohete",
		description: "Descenso controlado con empuje variable.",
		href: "https://control-sim2-rfnj.vercel.app/rocket-landing/",
	},
];

//redes oficiales del capítulo (se usan en navbar, cta y footer)
export const socialLinks = {
	instagram: {
		label: "Instagram",
		handle: "@ieee_css_ucb",
		href: "https://www.instagram.com/ieee_css_ucb/",
	},
};

//los items con "items" se renderizan como dropdown destacado en el navbar
export const navLinks = [
	{ label: "Nosotros", href: "#nosotros" },
	{ label: "Actividades", href: "#actividades" },
	{ label: "Galería", href: "#galeria" },
	{ label: "Miembros", href: "#miembros" },
	{ label: "Contacto", href: "#contacto" },
	{ label: "Simuladores", items: simulatorLinks },
];

export const heroData = {
	ctaText: "Conoce al equipo",
	ctaLink: "#miembros",
	//stats del hero como en la imagen de referencia
	stats: [
		{ value: "13", label: "Miembros Activos" },
		{ value: "3", label: "Eventos por año" },
		{ value: "1°", label: "Año de operación" },
	],
};

export const aboutData = {
	eyebrow: "Sobre nosotros",
	sectionTitle: "Ingeniería de Control al alcance de todos",
	description:
		"La IEEE Control Systems Society (CSS) es una de las sociedades técnicas más importantes del mundo en el campo del control automático. Nuestro capítulo estudiantil lleva ese conocimiento a los estudiantes de nuestra comunidad.",
	//features con título descripción y color del dot
	features: [
		{
			title: "Comunidad Técnica",
			description:
				"Espacios de aprendizaje colaborativo sobre teoría de control, robótica y sistemas dinámicos.",
			color: "bg-green",
		},
		{
			title: "Red profesional IEEE",
			description:
				"Acceso a publicaciones, talleres y conexiones con ingenieros de todo el mundo.",
			color: "bg-green",
		},
		{
			title: "Actividades frecuentes",
			description: "Discusiones de papers, cursos de aplicación, y más.",
			color: "bg-green",
		},
	],
	//card global del lado derecho
	globalCard: {
		title: "Parte de una red global",
		descriptionParts: {
			before: "La IEEE Control Systems Society reúne a más de ",
			highlight: "10,000 profesionales",
			after:
				" en todo el mundo, con publicaciones líderes como IEEE Transactions on Control Systems Technology.",
		},
		stats: [
			{ value: "10K+", label: "Miembros Globales" },
			{ value: "100+", label: "Capítulos" },
		],
	},
};

export const activitiesData = {
	eyebrow: "Lo que hacemos",
	sectionTitle: "Actividades del capítulo",
	sectionSubtitle:
		"Organizamos eventos, talleres y proyectos pensados para potenciar tu perfil académico y profesional.",
	activities: [
		{
			title: "Robótica competitiva",
			description:
				"El objetivo es que los estudiantes desarrollen habilidades para competir en la Robomatrix.",
			tag: "ABRIL",
			image:
				"https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
		},
		{
			title: "Journal Club",
			description:
				"Debates sobre papers en el área de la ingeniería, fomentando la discusión desde diversas perspectivas.",
			tag: "SEMANAL",
			image:
				"https://static.vecteezy.com/system/resources/thumbnails/001/225/111/small/close-up-of-hand-writing-on-document.jpg",
		},
		{
			title: "Webinars/Talleres",
			description:
				"Dictados por profesionales en el área con el objetivo de formar conocimientos en los sistemas de control.",
			tag: "BIMESTRAL",
			image:
				"https://media.istockphoto.com/id/1443320961/photo/female-african-entrepreneur-working-from-green-office-having-video-call-with-remote-partners.jpg?s=612x612&w=0&k=20&c=PtqjET_ZBNrCgmQ_FaLQ85RwZUXX9yZAtPJAwrt9s5c=",
		},
		//oculto hasta tener fotos propias del taller (ya se realizó)
		// {
		// 	title: "Taller de procesos estocásticos ITEC",
		// 	description:
		// 		"Ponentes internacionales hablando sobre procesos estocásticos.",
		// 	tag: "SEPTIEMBRE",
		// 	image:
		// 		"https://sites.usc.edu/quann/files/2019/09/atrias_stepping_stones.jpg",
		// },
	],
};

export const galleryData = {
	eyebrow: "Nuestros Momentos",
	sectionTitle: "Galería de Eventos",
	sectionSubtitle:
		"Revive los mejores momentos de nuestros talleres, competencias y reuniones.",
	photos: [
		{
			id: 1,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-1.jpeg",
			alt: "Inauguración Capítulo CSS 1",
		},
		{
			id: 2,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-2.jpeg",
			alt: "Inauguración Capítulo CSS 2",
		},
		{
			id: 3,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-3.jpeg",
			alt: "Inauguración Capítulo CSS 3",
		},
		{
			id: 4,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-4.jpeg",
			alt: "Inauguración Capítulo CSS 4",
		},
		{
			id: 5,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-5.jpeg",
			alt: "Inauguración Capítulo CSS 5",
		},
		{
			id: 6,
			url: "Gallery/Inauguracion/Inauguración/inauguracion-6.jpeg",
			alt: "Inauguración Capítulo CSS 6",
		},
	],
};

export const membersData = {
	eyebrow: "Conoce al equipo",
	sectionTitle: "Nuestros Miembros",
	sectionSubtitle: "Conoce a las personas que hacen posible el capítulo.",
	groups: [
		{
			groupName: "Docente Coordinador",
			members: [
				{
					name: "Andres Leonardo Gutierrez Rocha",
					role: "Coordinador",
					description:
						"Lic. en Ingenieria Mecatrónica. Docente en la Universidad Católica San Pablo.",
					image:
						"/inge.jpg",
					socials: { email: "andresguti.0023@gmail.com", phone: "" },
				},
			],
		},
		{
			groupName: "Dirección General",
			members: [
				{
					name: "Cecilia Medrano",
					role: "Presidenta",
					description:
						"Estudiante de Ingeniería Mecatrónica en la Universidad Católica San Pablo.",
					image:
						"/ceci_photoshoot.webp",
					socials: { email: "cmedrano@ucb.edu.bo", phone: "+591 62894722" },
				},
				{
					name: "Ignacio Durán",
					role: "Vicepresidente",
					description:
						"Estudiante de Ingeniería Mecatrónica en la Universidad Católica San Pablo.",
					image: "/igna_photoshoot.webp",
					socials: {
						email: "ignacioduranch963@gmail.com",
						phone: "+591 67947054",
					},
				},
				{
					name: "Samanta Padilla",
					role: "Tesorera",
					description:
						"Estudiante de Ingeniería Biomédica en la Universidad Católica San Pablo.",
					image:
						"/sam_photoshoot.webp",
					socials: { email: "06samanta@gmail.com", phone: "+591 72324067" },
				},
				{
					name: "Raquel Barco",
					role: "Coordinadora Técnica",
					description:
						"Estudiante de Ingeniería Industrial en la Universidad Católica San Pablo.",
					image: "/raquel_photoshoot.webp",
					socials: {
						email: "raquelvivian.bt13@gmail.com",
						phone: "+591 77541888",
					},
				},
				{
					name: "Víctor Montero",
					role: "Secretario",
					description:
						"Estudiante de Ingeniería Mecatrónica en la Universidad Católica San Pablo.",
					image:
						"/victor_photoshoot.webp",
					socials: { email: "andi853361@gmail.com", phone: "+591 67331447" },
				},
			],
		},
		{
			groupName: "Área de Redes",
			members: [
				{
					name: "Alejandro Bobarin",
					role: "Web Master",
					description:
						"Estudiante de Ingeniería de Sistemas en la Universidad Católica San Pablo.",
					image: "/ale_photoshoot.webp",
					socials: {
						email: "alejandro.a.bobarin.marquez@gmail.com",
						phone: "+591 76163319",
					},
				},
				{
					name: "Yesenia Cayo",
					role: "Coordinadora de Marketing/Publicidad",
					description:
						"Estudiante de Ingeniería en Innovación Empresarial en la Universidad Católica San Pablo.",
					image:
						"/yes_photoshoot.webp",
					socials: { email: "yeseniacayoenriquezz@gmail.com", phone: "+591 73896724" },
				},
				{
					name: "Mariana Villanueva",
					role: "Coordinadora de Imagen y diseño",
					description:
						"Estudiante de Ingeniería Mecatrónica en la Universidad Católica San Pablo.",
					image:
						"/mari_photoshoot.webp",
					socials: { email: "marianamvc18@gmail.com", phone: "+591 70425719" },
				},
			],
		},
		{
			groupName: "Área de Actividades",
			members: [
				{
					name: "Marisel Martinez",
					role: "Coordinadora de Actividades STEM",
					description:
						"Estudiante de Ingeniería Biomédica en la Universidad Católica San Pablo.",
					image: "/marisel_photoshoot.webp",
					socials: { email: "mariselm2705@gmail.com", phone: "+591 68280565" },
				},
				{
					name: "Carla Montoya",
					role: "Asistente de Actividades STEM",
					description:
						"Estudiante de Ingeniería Biomédica en la Universidad Católica San Pablo.",
					image:
						"/carla_photoshoot.webp",
					socials: { email: "Carlita.daniela.montoya@gmail.com", phone: "+591 63389768" },
				},
			],
		},
	],
};

export const ctaData = {
	eyebrow: "Únete a nosotros",
	title: "¡Forma parte del capítulo!",
	description:
		"Abierto a todos los estudiantes de ingeniería. No necesitas experiencia previa, solo pasión por los sistemas de control y la tecnología.",
	buttonText: "Contáctanos por e-mail",
	buttonLink: "mailto:ieeecssucb@gmail.com",
	instagramText: "Síguenos en Instagram",
	buttonSubtext:
		"También puedes encontrarnos en el campus o en nuestras redes oficiales.",
};

export const footerData = {
	brandPrefix: "Capítulo ",
	brandHighlight: "CSS",
	brandSuffix: " IEEE",
	description:
		"Capítulo estudiantil de la IEEE Control Systems Society. Formando ingenieros de control para los desafíos del mañana.",
	copyright: `© ${new Date().getFullYear()} IEEE CSS Student Chapter — Universidad Católica San Pablo. Todos los derechos reservados.`,
	resourcesTitle: "Recursos IEEE",
	links: [
		{ label: "IEEE.org", href: "https://ieee.org" },
		{ label: "CSS Internacional", href: "https://ieeecss.org/" },
		{
			label: "IEEE Xplore",
			href: "https://ieeexplore.ieee.org/Xplore/",
		},
		{ label: "IEEE Students", href: "https://students.ieee.org/" },
	],
	affiliationText: "Capítulo estudiantil afiliado a ",
	affiliationHighlight: "IEEE & CSS",
	affiliationSuffix: ", y a la ",
	affiliationLinkText: "UCB",
	affiliationLinkHref: "https://lpz.ucb.edu.bo/",
};
