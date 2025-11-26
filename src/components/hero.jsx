import React from "react";
import React, { useState } from "react";
// Ícones Lucide para a Landing Page
import { 
    Menu, X, Instagram, Facebook, MessageCircle, Home, BookOpen, Users, Mail, Zap, Target, BarChart3, Clock, CheckCircle, 
    Layers, Award, Shield, DollarSign, Star, Calendar, Microscope, UserSquare, Handshake
} from "lucide-react";
import logo from  './assets/logo.png'
import heroimg from './assets/hero.avif'
import imgsobre from './assets/imgsobre.png'

// URL de placeholder atualizada para refletir o tema Preto (bg-gray-900) e Ciano Metálico (text-cyan-400)
const logoPlaceholderUrl = "https://placehold.co/80x80/0f172a/06b6d4?text=HIGH+CONV"; 
const speakerPlaceholderUrl = "https://placehold.co/400x500/0f172a/06b6d4?text=Willian+W.B";

// Link de WhatsApp Centralizado (MANTIDO)
const whatsappLink = "https://wa.me/5591986283656?text=Ol%C3%A1%2C%20Vim%20atrav%C3%A9s%20do%20site%20para%20participar%20do%20evento%20de%20refrigera%C3%A7%C3%A3o%205.0";

const navItems = [
    { name: "Home", href: "#home", icon: Home },
    { name: "Benefícios", href: "#beneficios", icon: Zap },
    { name: "Módulos", href: "#modulos", icon: Layers },
    { name: "Depoimentos", href: "#depoimentos", icon: Users },
    { name: "Sobre o Curso", href: "#sobre", icon: UserSquare }, // Nova Rota
    { name: "Investimento", href: "#investimento", icon: DollarSign },
];

// ---------------------------------------------
// COMPONENTE 1: Navegação (Nav)
// ---------------------------------------------
function Nav() {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full fixed top-0 left-0 bg-gray-900 shadow-2xl z-50 h-20 flex items-center border-b border-cyan-500/20">
            <nav className="max-w-7xl mx-auto w-full px-4 flex items-center justify-between">
                
                {/* Logo - Usando Placeholder URL (substituir por logo real) */}
                <div className="flex items-center flex-shrink-0 transition duration-300 hover:scale-105">
                    <img 
                        src={logo} 
                        alt="Logo de Conversão" 
                        className="w-20 h-20 object-contain rounded-lg shadow-lg" 
                    />
                </div>

                {/* Botão Mobile (Hamburger/X) */}
                <button 
                    className="md:hidden text-cyan-400 focus:outline-none z-[100] transition duration-300 hover:text-cyan-200"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Fechar Menu" : "Abrir Menu"}
                >
                    {open ? <X size={28} className="animate-in fade-in" /> : <Menu size={28} className="animate-in fade-in" />}
                </button>

                {/* Menu Principal (UL) */}
                <ul
                    className={`
                        md:flex md:items-center 
                        absolute md:static inset-x-0 top-20 
                        w-full md:w-auto 
                        bg-gray-900 md:bg-transparent 
                        shadow-2xl md:shadow-none 
                        transition-all duration-500 ease-in-out 
                        overflow-hidden 
                        ${open ? "max-h-screen opacity-100" : "max-h-0 opacity-0 md:opacity-100 md:max-h-full"}
                    `}
                >
                    {navItems.map((item, i) => (
                        <li
                            key={i}
                            className="md:ml-6 p-4 md:p-0 border-b border-gray-700 md:border-b-0 text-center transform transition duration-300 hover:scale-[1.02] md:hover:scale-100" 
                        >
                            <a
                                href={item.href}
                                className="text-white hover:text-cyan-400 relative group block text-lg font-bold py-1 transition duration-200" 
                                onClick={() => setOpen(false)} 
                            >
                                <span className="md:hidden inline-block mr-2 align-middle">
                                    <item.icon size={18} className="text-cyan-400" />
                                </span>
                                {item.name}
                                <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        </li>
                    ))}
                    
                    <hr className="md:hidden border-gray-700 mx-4 my-2" />

                    {/* Ícones Sociais Mobile */}
                    <div className="flex gap-6 p-6 justify-center md:hidden"> 
                        <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Instagram size={28} /></a>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><MessageCircle size={28} /></a>
                        <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Facebook size={28} /></a>
                    </div>
                </ul>

                {/* Ícones Sociais Desktop */}
                <div className="hidden md:flex gap-6">
                    <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Instagram size={24} /></a>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><MessageCircle size={24} /></a>
                    <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Facebook size={24} /></a>
                </div>
            </nav>
        </header>
    );
}

// ---------------------------------------------
// COMPONENTE 2: Seção Hero (HeroSection)
// ---------------------------------------------
function HeroSection() {
    return (
        <section id="home" className="relative w-full min-h-screen bg-gradient-to-br from-gray-950 to-gray-800 text-white flex items-center justify-center pt-20 pb-10 md:py-0 overflow-hidden">
            
            {/* Elementos de fundo abstratos */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <radialGradient id="gradient1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <circle cx="20" cy="80" r="30" fill="url(#gradient1)" />
                    <circle cx="80" cy="30" r="40" fill="url(#gradient1)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between z-10 gap-12">
                
                {/* Lado Esquerdo: Conteúdo de Texto e Botão */}
                <div className="md:w-1/2 text-center md:text-left space-y-6">
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 animate-fade-in-down drop-shadow-lg">
                        Refrigeração 5.0
                        <br />
                        O Futuro da Eficiência
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 animate-fade-in delay-200">
                        {/* TEXTO CORRIGIDO: Adicionando os equipamentos */}
                        Descubra a tecnologia revolucionária que está redefinindo o setor de geladeiras, freezers e bebedouros. 
                        Mais inteligente, mais rápido, mais sustentável.
                        <strong className="text-cyan-300 block mt-2">Você está pronto para a próxima era?</strong>
                    </p>
                    
                    {/* Botão de WhatsApp CTA */}
                    <div className="mt-8 animate-fade-in delay-400">
                        <a 
                            href={whatsappLink}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50 group"
                        >
                            <MessageCircle size={28} className="mr-3 group-hover:rotate-6 transition-transform duration-300" />
                            Quero Dominar a Refrigeração 5.0!
                        </a>
                        <p className="text-sm text-gray-400 mt-2">Clique e fale conosco no WhatsApp agora!</p>
                    </div>
                </div>

                {/* Lado Direito: Imagem do Palestrante */}
                <div className="md:w-1/2 flex justify-center md:justify-end animate-fade-in delay-600">
                    <div className="relative w-64 h-80 md:w-80 md:h-[400px] bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                        <img 
                            src={heroimg} 
                            alt="Palestrante do Curso Refrigeração 5.0" 
                            className="absolute inset-0 w-full h-full object-cover object-center" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-70"></div> 
                        <p className="absolute bottom-4 left-4 text-white text-lg font-semibold z-10">Willian W.B de Souza</p>
                    </div>
                </div>

            </div>
        </section>
    );
}

// ---------------------------------------------
// COMPONENTE 3: Seção de Benefícios (BeneficiosSection)
// ---------------------------------------------
function BeneficiosSection() {
    const benefits = [
        { 
            icon: Zap, 
            title: "Eficiência Máxima", 
            description: "Aprenda a reduzir o consumo energético em até 40% com as novas tecnologias de compressores." 
        },
        { 
            icon: Target, 
            title: "Diagnóstico Preciso", 
            description: "Domine ferramentas de IA para identificar e resolver falhas antes que elas ocorram." 
        },
        { 
            icon: BarChart3, 
            title: "Renda Turbinada", 
            description: "Qualifique-se para projetos de alto valor e aumente seu faturamento em 50% no próximo ano." 
        },
        { 
            icon: Clock, 
            title: "Instalação Rápida", 
            description: "Técnicas otimizadas para reduzir o tempo de instalação de sistemas complexos em 30%." 
        },
    ];

    return (
        <section id="beneficios" className="w-full bg-gray-900 text-white py-20 border-t border-cyan-500/20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 p-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    Por Que a Refrigeração 5.0?
                </h2>
                
                <p className="text-center text-xl text-gray-300 max-w-3xl mx-auto mb-16">
                    {/* TEXTO JÁ ESTAVA CORRETO */}
                    Pare de consertar o passado. Este curso é a chave para a maestria total em Geladeiras, Freezers e Bebedouros da nova geração (Inverter e IoT).
                </p>

                {/* Grid de Benefícios */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div 
                            key={index} 
                            className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:border-cyan-500 transform hover:scale-[1.03] transition duration-300 space-y-4"
                        >
                            <div className="flex items-center justify-center">
                                {/* Ícone */}
                                <div className="p-3 rounded-full bg-cyan-600/20">
                                    <benefit.icon size={36} className="text-cyan-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-center text-cyan-200">{benefit.title}</h3>
                            <p className="text-gray-400 text-center">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                {/* CTA de Benefícios */}
                <div className="text-center mt-16">
                    <a 
                        href={whatsappLink}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out"
                    >
                        <CheckCircle size={24} className="mr-3" />
                        Garantir Minha Vaga Agora!
                    </a>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------
// NOVO COMPONENTE 4: Módulos do Curso (ModulosSection)
// ---------------------------------------------
function ModulosSection() {
    const modules = [
        { 
            title: "Módulo 1: Fundamentos Inverter", 
            content: "Domine a lógica de operação dos compressores Inverter e o segredo dos ciclos de degelo inteligente.", 
            icon: Microscope 
        },
        { 
            title: "Módulo 2: Eletrônica Embarcada", 
            content: "Análise avançada de placas principais, testes de componentes SMD e reparo eficaz de fontes chaveadas.", 
            icon: Layers 
        },
        { 
            title: "Módulo 3: Sistemas IoT & Wi-Fi", 
            content: "Integração e manutenção de refrigeradores conectados (Smart Refrigerators) e diagnóstico remoto de falhas.", 
            icon: Target 
        },
        { 
            title: "Módulo 4: Gás Refrigerante (R-290/R600a)", 
            content: "Segurança, manuseio e técnicas de carga precisas para refrigerantes inflamáveis de nova geração.", 
            icon: Zap 
        },
    ];

    return (
        <section id="modulos" className="w-full bg-gray-950 text-white py-20 border-t border-cyan-500/20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    O Que Você Vai Aprender?
                </h2>
                
                {/* Lista de Módulos (com layout 1/2 e 1/2) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {modules.map((mod, index) => (
                        <div 
                            key={index} 
                            className="flex items-start bg-gray-800 p-6 rounded-xl shadow-xl border-l-4 border-cyan-500 transition duration-300 hover:bg-gray-700/50"
                        >
                            <div className="p-4 rounded-full bg-cyan-600/30 mr-4 flex-shrink-0">
                                <mod.icon size={28} className="text-cyan-400" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2 text-cyan-200">{mod.title}</h3>
                                <p className="text-gray-400">{mod.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA de Módulos */}
                <div className="text-center mt-16">
                    <a 
                        href={whatsappLink}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out"
                    >
                        <Calendar size={24} className="mr-3" />
                        Ver Datas e Inscrever-se!
                    </a>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------
// COMPONENTE 5: Depoimentos (TestimonialsSection) - AJUSTADO PARA 4 CARDS
// ---------------------------------------------
function TestimonialsSection() {
    const testimonials = [
        { 
            name: "Lucas R.", 
            role: "Técnico Especialista - SP", 
            text: "Em dois meses, recuperei o investimento do curso apenas com serviços Inverter. O módulo de IoT abriu portas para clientes de alto padrão. Recomendo 100%!",
            avatar: "https://placehold.co/80x80/292524/06b6d4?text=LR" 
        },
        { 
            name: "Mariana F.", 
            role: "Proprietária de Assistência - MG", 
            text: "O diagnóstico preciso me salvou de prejuízos enormes com troca de peças desnecessárias. A clareza das aulas é incomparável.",
            avatar: "https://placehold.co/80x80/292524/06b6d4?text=MF" 
        },
        { 
            name: "João V.", 
            role: "Autônomo de Refrigeração - RJ", 
            text: "O suporte técnico é o melhor do mercado. Todas as minhas dúvidas sobre o R-290 foram respondidas na hora, me dando segurança total.",
            avatar: "https://placehold.co/80x80/292524/06b6d4?text=JV" 
        },
        { 
            name: "Patrícia D.", 
            role: "Eletricista Industrial - BA", 
            text: "Aprender sobre a eletrônica embarcada me permitiu consertar placas que antes eu descartaria. O retorno financeiro foi imediato.",
            avatar: "https://placehold.co/80x80/292524/06b6d4?text=PD" 
        },
    ];

    // Alterado para grid de 4 colunas em telas grandes (lg:grid-cols-4)
    return (
        <section id="depoimentos" className="w-full bg-gray-900 text-white py-20 border-t border-cyan-500/20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    Quem Fez, Recomenda
                </h2>
                
                {/* Grid de 4 Depoimentos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index} 
                            className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700 transform transition duration-500 hover:shadow-cyan-500/30 hover:scale-[1.02]"
                        >
                            <div className="flex justify-start mb-4">
                                {/* Estrelas de avaliação */}
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} fill="gold" className="text-yellow-400 w-4 h-4 inline-block mr-0.5" />
                                ))}
                            </div>

                            <p className="text-md italic text-gray-300 h-20 overflow-hidden line-clamp-3">"{testimonial.text}"</p> {/* Limitado a 3 linhas para manter o card uniforme */}
                            
                            <div className="flex items-center mt-6 pt-4 border-t border-gray-700">
                                <img 
                                    src={testimonial.avatar} 
                                    alt={`Foto de ${testimonial.name}`} 
                                    className="w-10 h-10 rounded-full object-cover ring-2 ring-cyan-500 mr-3 flex-shrink-0" 
                                />
                                <div>
                                    <p className="font-semibold text-cyan-200 text-sm">{testimonial.name}</p>
                                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA de Depoimentos */}
                <div className="text-center mt-12">
                    <a href={whatsappLink} className="text-cyan-400 hover:text-cyan-300 font-semibold underline text-lg transition duration-300">
                        Veja mais depoimentos em nosso WhatsApp!
                    </a>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------
// NOVO COMPONENTE 6: Seção Sobre o Palestrante (AboutSection)
// ---------------------------------------------
function AboutSection() {
    return (
        <section id="sobre" className="w-full bg-gray-950 text-white py-20 border-t border-cyan-500/20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    A Força Por Trás da Refrigeração 5.0
                </h2>
                
                <div className="flex flex-col lg:flex-row items-center gap-12 bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
                    
                    {/* Lado Esquerdo: Foto e Título */}
                    <div className="lg:w-1/3 flex flex-col items-center text-center">
                        <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-cyan-500/50 shadow-xl mb-4">
                            <img 
                                src={imgsobre} 
                                alt="Palestrante Willian W.B de Souza" 
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <h3 className="text-3xl font-bold text-cyan-400">Willian W.B de Souza</h3>
                        <p className="text-lg text-gray-400 mt-1">Especialista Master em Sistemas Inverter & IoT</p>
                        
                        <div className="flex mt-4 space-x-4">
                            <span className="flex items-center text-gray-300"><Award size={20} className="text-yellow-400 mr-2" />  Anos de Experiência</span>
                        </div>
                    </div>

                    {/* Lado Direito: História e Motivação */}
                    <div className="lg:w-2/3 space-y-6">
                        <h4 className="text-2xl font-semibold text-cyan-200 border-b border-gray-700 pb-2">Nossa História: Da Bancada ao 5.0</h4>
                        <p className="text-gray-300 leading-relaxed">
                            {/* TEXTO CORRIGIDO: Adicionando os equipamentos */}
                            "Eu vi o mercado mudar drasticamente. A refrigeração tradicional de geladeiras, freezers e bebedouros se tornou obsoleta com a chegada do Inverter e, mais recentemente, dos sistemas IoT. Muitos técnicos ficaram para trás, frustrados com placas caras e diagnósticos complexos.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            O curso Refrigeração 5.0 nasceu dessa necessidade: capacitar a próxima geração de técnicos. Não apenas para consertar, mas para dominar a tecnologia que está por vir, transformando cada desafio em uma oportunidade de faturamento. É o meu conhecimento de mais de uma década, condensado no método mais prático e lucrativo do Brasil."
                        </p>
                        
                        <div className="mt-8">
                            <a 
                                href={whatsappLink}
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                            >
                                <Handshake size={20} className="mr-3" />
                                Fale com o Willian Agora!
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------
// COMPONENTE 7: Preço e Garantia (PricingSection)
// ---------------------------------------------
function PricingSection() {
    return (
        <section id="investimento" className="w-full bg-gray-900 text-white py-20 border-t border-cyan-500/20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    Invista no Seu Futuro 5.0
                </h2>
                
                <div className="flex justify-center">
                    {/* Card de Preço Centralizado */}
                    <div className="w-full max-w-lg bg-gray-800 p-8 sm:p-10 rounded-3xl shadow-2xl border-4 border-cyan-600 transform hover:scale-[1.02] transition duration-500">
                        <p className="text-2xl font-bold text-gray-400 text-center uppercase tracking-widest mb-4">Acesso Completo</p>
                        
                        <div className="text-center mb-6">
                            <p className="text-4xl line-through text-red-500">De R$ 1.997,00</p>
                            <p className="text-6xl font-extrabold text-cyan-400 my-2">
                                R$ 997,00
                            </p>
                            <p className="text-xl text-gray-300">ou 12x de R$ 99,90</p>
                        </div>
                        
                        <p className="text-center text-lg text-gray-300 mb-8">
                            Desconto especial de lançamento por tempo limitado.
                        </p>

                        {/* Botão CTA Final */}
                        <a 
                            href={whatsappLink}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-2xl rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.03] transition-all duration-300 ease-in-out"
                        >
                            <CheckCircle size={28} className="mr-3" />
                            Garantir Minha Vaga e Desconto!
                        </a>
                        
                        {/* Garantia */}
                        <div className="flex items-center justify-center mt-8 text-center text-gray-400">
                            <Shield size={24} className="text-yellow-500 mr-3 flex-shrink-0" />
                            <p className="text-sm">
                                Sua Satisfação é 100% Garantida. Você tem 7 dias para testar o curso. Se não gostar, devolvemos seu investimento.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

// ---------------------------------------------
// COMPONENTE 8: Footer (Rodapé)
// ---------------------------------------------
function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-cyan-500/20 text-white py-10">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Instagram size={20} /></a>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><MessageCircle size={20} /></a>
                    <a href="#" className="transform transition hover:scale-125 text-gray-400 hover:text-cyan-400"><Facebook size={20} /></a>
                </div>
                <p className="text-sm text-gray-500">&copy; 2025 TawanLab - Todos os direitos reservados.</p>
                <div className="mt-3 text-xs text-gray-600">
                    <a href="#" className="hover:text-cyan-400 mx-2">Termos de Uso</a>
                    <span className="text-gray-700">|</span>
                    <a href="#" className="hover:text-cyan-400 mx-2">Política de Privacidade</a>
                </div>
            </div>
        </footer>
    );
}

// ---------------------------------------------
// COMPONENTE PRINCIPAL (App)
// ---------------------------------------------
export default function App() {
    return (
        <div className="relative min-h-screen bg-gray-950">
            <Nav />
            <main>
                <HeroSection />
                <BeneficiosSection />
                <ModulosSection />
                <TestimonialsSection /> {/* Depoimentos com 4 cards */}
                <AboutSection /> {/* Nova Seção "Sobre" */}
                <PricingSection />
            </main>
            <Footer />
            
            {/* Botão Flutuante de WhatsApp (Permanente) */}
            <a 
                href={whatsappLink}
                target="_blank" 
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 p-4 bg-green-500 rounded-full shadow-2xl hover:bg-green-600 transform hover:scale-110 transition duration-300 z-50 animate-pulse"
                aria-label="Fale Conosco no WhatsApp"
            >
                <MessageCircle size={32} className="text-white" />
            </a>
        </div>
    );
}