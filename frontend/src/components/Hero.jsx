import { heroData } from "../data/siteData";
import { ChevronDown } from "lucide-react";
import { Reveal } from "../hooks/useReveal";

//sección hero con diseño premium y animaciones de entrada
export default function Hero() {
	return (
		<section
			id="inicio"
			className="relative min-h-screen flex items-center overflow-hidden bg-navy"
		>
			{/*malla de brazo robótico animada*/}
			<div className="absolute inset-0 pointer-events-none overflow-hidden">
				<RobotArmWireframe />
			</div>

			{/*glow/resplandor sutil abajo a la derecha estilo lens flare*/}
			<div className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] pointer-events-none translate-y-1/2">
				<div className="absolute inset-0 rounded-full bg-green/10 blur-[120px]" />
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-green/20 blur-[25px]" />
			</div>

			{/*contenido principal del hero*/}
			<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
				<div className="max-w-[540px]">
					{/*título principal*/}
					<Reveal delay={100}>
						<h1 className="font-heading leading-[1.1] tracking-tight">
							<span className="text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] font-normal text-white drop-shadow-sm">
								Sistemas de{" "}
							</span>
							<span className="text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] font-extrabold text-white drop-shadow-md">
								Control
							</span>
							<br />
							<span className="text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] font-normal text-white drop-shadow-sm">
								para el{" "}
							</span>
							<span
								className="text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] font-bold text-green"
								style={{ textShadow: "0 0 16px rgba(111,175,143,0.3)" }}
							>
								Futuro
							</span>
						</h1>
					</Reveal>

					{/*subtítulo / descripción*/}
					<Reveal delay={250}>
						<p className="mt-6 text-white/70 text-[14px] sm:text-[15px] leading-[1.8] font-body font-light pr-4">
							Somos el capítulo estudiantil de la{" "}
							<span className="text-green font-semibold">
								IEEE Control Systems Society
							</span>{" "}
							de la{" "}
							<span className="text-white font-semibold">
								Universidad Católica San Pablo
							</span>
							. Conectamos a estudiantes apasionados por la ingeniería de control,
							la automatización y los sistemas dinámicos con la comunidad
							científica global.
						</p>
					</Reveal>

					{/*botón cta*/}
					<Reveal delay={400}>
						<div className="mt-8">
							<a
								href={heroData.ctaLink}
								id="hero-cta"
								className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-green text-navy text-[12px] font-bold font-heading uppercase tracking-wider transition-all duration-300 hover:bg-green-light shadow-[0_4px_24px_rgba(111,175,143,0.25)] hover:shadow-[0_8px_32px_rgba(111,175,143,0.4)] hover:-translate-y-0.5"
							>
								{heroData.ctaText}
							</a>
						</div>
					</Reveal>

					{/*fina línea divisoria horizontal*/}
					<Reveal delay={500}>
						<div className="w-full max-w-[360px] h-px bg-gradient-to-r from-white/20 to-transparent my-10" />
					</Reveal>

					{/*estadísticas de impacto con brillos en los números*/}
					<div className="space-y-4">
						{heroData.stats.map((stat, i) => (
							<Reveal key={i} delay={550 + i * 120}>
								<div className="flex items-center gap-4 group cursor-default">
									<span
										className="w-12 text-right font-heading text-[1.85rem] font-bold text-green leading-none transition-transform duration-300 group-hover:scale-105"
										style={{
											textShadow:
												"0 0 16px rgba(111,175,143,0.5), 0 0 32px rgba(111,175,143,0.2)",
										}}
									>
										{stat.value}
									</span>
									<span className="text-white/40 text-[12px] font-body tracking-[0.1em] uppercase font-medium">
										{stat.label}
									</span>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</div>

			{/*flecha indicadora animada al fondo*/}
			<div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-green/40 animate-bounce">
				<ChevronDown size={32} strokeWidth={1.5} />
			</div>
		</section>
	);
}

//brazo robótico wireframe animado
function RobotArmWireframe() {
  return (
    <svg
      className="absolute right-0 sm:right-[-10%] md:right-[-5%] lg:right-[5%] top-[55%] -translate-y-1/2 w-[1000px] h-[1000px] opacity-20 pointer-events-none"
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>
        {`
          @keyframes floatArm {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
          @keyframes shoulderRotate {
            0% { transform: rotate(-2deg); }
            50% { transform: rotate(4deg); }
            100% { transform: rotate(-2deg); }
          }
          @keyframes elbowRotate {
            0% { transform: rotate(0deg); }
            50% { transform: rotate(-10deg); }
            100% { transform: rotate(0deg); }
          }
          @keyframes wristRotate {
            0% { transform: rotate(5deg); }
            50% { transform: rotate(-5deg); }
            100% { transform: rotate(5deg); }
          }
          .wire {
            stroke: #6FAF8F;
            stroke-width: 1.5;
            vector-effect: non-scaling-stroke;
            stroke-linecap: round;
            stroke-linejoin: round;
          }
          .wire-thick {
            stroke: #6FAF8F;
            stroke-width: 3;
            vector-effect: non-scaling-stroke;
          }
          .wire-fill {
            fill: rgba(111,175,143,0.06);
          }
          .node {
            fill: #6FAF8F;
            filter: drop-shadow(0 0 8px #6FAF8F);
          }
          .dash {
            stroke-dasharray: 6 6;
          }
        `}
      </style>

      <g style={{ animation: 'floatArm 10s ease-in-out infinite' }}>
        {/*base*/}
        <g>
          <polygon points="400,800 800,800 650,650 550,650" className="wire wire-fill" />
          <polygon points="400,800 600,720 800,800" className="wire" />
          <polygon points="550,650 600,720 650,650" className="wire" />
          <line x1="400" y1="800" x2="550" y2="650" className="wire" />
          <line x1="800" y1="800" x2="650" y2="650" className="wire" />
          <circle cx="600" cy="720" r="4" className="node" />
        </g>

        {/*dynamic arm system*/}
        <g style={{ transformOrigin: '600px 650px', animation: 'shoulderRotate 8s ease-in-out infinite' }}>
          
          {/*shoulder joint j1*/}
          <circle cx="600" cy="650" r="45" className="wire" />
          <circle cx="600" cy="650" r="30" className="wire dash" />
          <circle cx="600" cy="650" r="15" className="wire" />
          <circle cx="600" cy="650" r="4" className="node" />

          {/*lower arm*/}
          <polygon points="555,650 420,300 480,300 645,650" className="wire wire-fill" />
          <polygon points="555,650 510,480 420,300" className="wire" />
          <polygon points="645,650 510,480 480,300" className="wire" />
          <line x1="510" y1="480" x2="600" y2="650" className="wire dash" />
          <line x1="510" y1="480" x2="450" y2="300" className="wire dash" />
          <circle cx="510" cy="480" r="4" className="node" />

          {/*forearm group*/}
          <g style={{ transformOrigin: '450px 300px', animation: 'elbowRotate 6s ease-in-out infinite' }}>
            
            {/*elbow joint j2*/}
            <circle cx="450" cy="300" r="35" className="wire wire-thick" />
            <circle cx="450" cy="300" r="20" className="wire dash" />
            <circle cx="450" cy="300" r="4" className="node" />

            {/*upper arm*/}
            <polygon points="430,270 180,380 220,420 470,330" className="wire wire-fill" />
            <polygon points="430,270 320,350 180,380" className="wire" />
            <polygon points="470,330 320,350 220,420" className="wire" />
            <line x1="320" y1="350" x2="450" y2="300" className="wire dash" />
            <line x1="320" y1="350" x2="200" y2="400" className="wire dash" />
            <circle cx="320" cy="350" r="4" className="node" />

            {/*wrist & gripper group*/}
            <g style={{ transformOrigin: '200px 400px', animation: 'wristRotate 4s ease-in-out infinite' }}>
              
              {/*wrist joint j3*/}
              <circle cx="200" cy="400" r="25" className="wire" />
              <circle cx="200" cy="400" r="12" className="wire dash" />
              <circle cx="200" cy="400" r="4" className="node" />

              {/*gripper base*/}
              <polygon points="190,380 110,400 130,440 210,420" className="wire wire-fill" />
              <line x1="190" y1="380" x2="130" y2="440" className="wire" />
              <line x1="110" y1="400" x2="210" y2="420" className="wire" />

              {/*top jaw*/}
              <polygon points="110,400 50,380 70,410 130,415" className="wire wire-fill" />
              <line x1="110" y1="400" x2="70" y2="410" className="wire" />
              <circle cx="70" cy="410" r="3" className="node" />

              {/*bottom jaw*/}
              <polygon points="130,440 60,480 80,450 110,425" className="wire wire-fill" />
              <line x1="130" y1="440" x2="80" y2="450" className="wire" />
              <circle cx="80" cy="450" r="3" className="node" />
              
              {/*energy particle*/}
              <circle cx="50" cy="430" r="6" className="node" style={{ opacity: 0.5 }} />
            </g>

          </g>
        </g>
      </g>
    </svg>
  );
}
