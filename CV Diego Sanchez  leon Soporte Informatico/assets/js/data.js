const cvData = {
    es: {
        header: {
            name: "Diego Sánchez León",
            title: "Soporte Informático | Analista Programador",
            summary: "Especialista en Soporte TI con sólida base en análisis y desarrollo. Experto en resolución de incidentes N1/N2, mantenimiento preventivo/correctivo y administración de sistemas Windows/Linux. Enfocado en la optimización de procesos mediante automatización y herramientas ITSM para garantizar la continuidad operativa y satisfacción del usuario final.",
            buttons: {
                download: "Descargar CV (PDF)",
                github: "Ver GitHub",
                contact: "Contacto"
            }
        },
        about: {
            title: "Sobre Mí",
            description: "Soy un profesional apasionado por la tecnología y la resolución eficiente de problemas técnicos. Mi enfoque combina la capacidad técnica del Soporte TI con la mentalidad analítica de un Desarrollador, permitiéndome no solo solucionar incidentes, sino también documentar y automatizar tareas repetitivas para mejorar la eficiencia del departamento de TI.",
            offerTitle: "Lo que ofrezco:",
            offers: [
                "Resolución experta de incidentes de hardware y software (N1/N2).",
                "Gestión y administración de usuarios en Active Directory y Microsoft 365.",
                "Implementación de flujos de trabajo automatizados con PowerShell y Python.",
                "Documentación técnica detallada y creación de bases de conocimientos (KB).",
                "Configuración y troubleshooting de redes y conectividad VPN.",
                "Mantenimiento integral del parque informático e inventariado."
            ]
        },
        skills: {
            title: "Habilidades Técnicas",
            categories: [
                {
                    name: "Soporte y Sistemas",
                    skills: [
                        { name: "Windows Server/Client", level: 90 },
                        { name: "Linux (Debian/Ubuntu/CentOS)", level: 80 },
                        { name: "Active Directory / GPO", level: 85 },
                        { name: "Microsoft 365 / Admin Center", level: 85 },
                        { name: "Hardware & Periféricos", level: 95 }
                    ]
                },
                {
                    name: "Redes y Conectividad",
                    skills: [
                        { name: "TCP/IP, DNS, DHCP", level: 85 },
                        { name: "Wi-Fi & VPN Setup", level: 80 },
                        { name: "Network Troubleshooting", level: 85 },
                        { name: "MicroTik / CISCO (Básico)", level: 70 }
                    ]
                },
                {
                    name: "Automatización y Programación",
                    skills: [
                        { name: "PowerShell & Bash", level: 80 },
                        { name: "Python (Scripts)", level: 75 },
                        { name: "HTML / CSS / JavaScript", level: 85 },
                        { name: "Git / GitHub", level: 80 }
                    ]
                },
                {
                    name: "Herramientas TI",
                    skills: [
                        { name: "GLPI / Jira Service Management", level: 90 },
                        { name: "AnyDesk / TeamViewer / RDP", level: 95 },
                        { name: "Zabbix / Monitoreo", level: 75 },
                        { name: "Virtualización (VMware/VirtualBox)", level: 80 }
                    ]
                }
            ]
        },
        experience: {
            title: "Experiencia Profesional",
            items: [
                {
                    role: "Soporte TI N2 / Analista Programador",
                    company: "Tech Solutions Corp",
                    period: "Enero 2022 - Presente",
                    achievements: [
                        "Reducción del 30% en el tiempo de respuesta a tickets mediante la implementación de scripts de automatización en PowerShell.",
                        "Liderazgo en la migración de 200+ estaciones de trabajo a Windows 11 sin interrupción de servicios.",
                        "Desarrollo de una herramienta interna para la gestión de inventario de hardware con Node.js.",
                        "Administración de infraestructura en la nube (Azure AD) y soporte remoto global."
                    ]
                },
                {
                    role: "Soporte Técnico Especialista N1",
                    company: "Innova Support Services",
                    period: "Marzo 2020 - Diciembre 2021",
                    achievements: [
                        "Resolución exitosa de más de 500 incidentes mensuales cumpliendo con el 98% de los SLA.",
                        "Creación de guías de usuario que redujeron las llamadas recurrentes un 15%.",
                        "Mantenimiento preventivo de servidores locales y configuración de backups periódicos.",
                        "Configuración y despliegue de software mediante SCCM."
                    ]
                }
            ]
        },
        projects: {
            title: "Proyectos Destacados",
            items: [
                {
                    name: "TicketFlow - Sistema de Tickets",
                    desc: "Aplicación web ligera para la gestión interna de requerimientos TI.",
                    tech: "HTML, CSS, JS, LocalStorage",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "InvSys - Inventariador Automático",
                    desc: "Script de PowerShell que recolecta hardware info y lo envía a una DB central.",
                    tech: "PowerShell, SQL",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "MonitorBot - Status Checker",
                    desc: "Bot de Python que monitorea la disponibilidad de servicios críticos y notifica vía Telegram.",
                    tech: "Python, API Telegram",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "DashBoard TI - Reportes de Soporte",
                    desc: "Panel visual para visualizar métricas de cumplimiento de SLA y carga de trabajo.",
                    tech: "JS, Chart.js",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "AutoInstall - Pack de Configuración",
                    desc: "Bash script para automatizar la configuración inicial de estaciones Linux en la empresa.",
                    tech: "Bash",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "LogParser Pro - Análisis de Logs",
                    desc: "Herramienta para filtrar y buscar errores en logs de servidores Windows de forma rápida.",
                    tech: "Python, Tkinter",
                    demo: "#",
                    repo: "#"
                }
            ]
        },
        tools: {
            title: "Herramientas que uso en Soporte TI"
        },
        contact: {
            title: "Contacto",
            namePlaceholder: "Nombre Completo",
            emailPlaceholder: "Correo Electrónico",
            messagePlaceholder: "Tu mensaje...",
            send: "Enviar Mensaje",
            success: "¡Mensaje listo! Se abrirá tu aplicación de correo."
        },
        footer: {
            rights: "Todos los derechos reservados."
        }
    },
    en: {
        header: {
            name: "Diego Sánchez León",
            title: "IT Support | Programmer Analyst",
            summary: "IT Support specialist with a solid foundation in analysis and development. Expert in N1/N2 incident resolution, preventive/corrective maintenance, and Windows/Linux systems administration. Focused on process optimization through automation and ITSM tools to ensure operational continuity and end-user satisfaction.",
            buttons: {
                download: "Download CV (PDF)",
                github: "View GitHub",
                contact: "Contact"
            }
        },
        about: {
            title: "About Me",
            description: "I am a professional passionate about technology and the efficient resolution of technical problems. My approach combines the technical capability of IT Support with the analytical mindset of a Developer, allowing me not only to solve incidents but also to document and automate repetitive tasks to improve the efficiency of the IT department.",
            offerTitle: "What I offer:",
            offers: [
                "Expert resolution of hardware and software incidents (N1/N2).",
                "User management and administration in Active Directory and Microsoft 365.",
                "Implementation of automated workflows with PowerShell and Python.",
                "Detailed technical documentation and creation of knowledge bases (KB).",
                "Network configuration and troubleshooting, including VPN connectivity.",
                "Comprehensive maintenance of tech inventory."
            ]
        },
        skills: {
            title: "Technical Skills",
            categories: [
                {
                    name: "Support & Systems",
                    skills: [
                        { name: "Windows Server/Client", level: 90 },
                        { name: "Linux (Debian/Ubuntu/CentOS)", level: 80 },
                        { name: "Active Directory / GPO", level: 85 },
                        { name: "Microsoft 365 / Admin Center", level: 85 },
                        { name: "Hardware & Peripherals", level: 95 }
                    ]
                },
                {
                    name: "Networking",
                    skills: [
                        { name: "TCP/IP, DNS, DHCP", level: 85 },
                        { name: "Wi-Fi & VPN Setup", level: 80 },
                        { name: "Network Troubleshooting", level: 85 },
                        { name: "MicroTik / CISCO (Basic)", level: 70 }
                    ]
                },
                {
                    name: "Automation & Coding",
                    skills: [
                        { name: "PowerShell & Bash", level: 80 },
                        { name: "Python (Scripts)", level: 75 },
                        { name: "HTML / CSS / JavaScript", level: 85 },
                        { name: "Git / GitHub", level: 80 }
                    ]
                },
                {
                    name: "IT Tools",
                    skills: [
                        { name: "GLPI / Jira Service Management", level: 90 },
                        { name: "AnyDesk / TeamViewer / RDP", level: 95 },
                        { name: "Zabbix / Monitoring", level: 75 },
                        { name: "Virtualization (VMware/VirtualBox)", level: 80 }
                    ]
                }
            ]
        },
        experience: {
            title: "Professional Experience",
            items: [
                {
                    role: "IT Support N2 / Programmer Analyst",
                    company: "Tech Solutions Corp",
                    period: "January 2022 - Present",
                    achievements: [
                        "Reduced ticket response time by 30% by implementing PowerShell automation scripts.",
                        "Led the migration of 200+ workstations to Windows 11 without service interruption.",
                        "Developed an internal hardware inventory management tool with Node.js.",
                        "Managed cloud infrastructure (Azure AD) and provided global remote support."
                    ]
                },
                {
                    role: "N1 Support Specialist",
                    company: "Innova Support Services",
                    period: "March 2020 - December 2021",
                    achievements: [
                        "Successfully resolved over 500 monthly incidents, meeting 98% of SLAs.",
                        "Created user guides that reduced recurring calls by 15%.",
                        "Preventive maintenance of local servers and configuration of periodic backups.",
                        "Software configuration and deployment using SCCM."
                    ]
                }
            ]
        },
        projects: {
            title: "Featured Projects",
            items: [
                {
                    name: "TicketFlow - Ticketing System",
                    desc: "Lightweight web application for internal IT requirements management.",
                    tech: "HTML, CSS, JS, LocalStorage",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "InvSys - Automatic Inventorier",
                    desc: "PowerShell script that collects hardware info and sends it to a central DB.",
                    tech: "PowerShell, SQL",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "MonitorBot - Status Checker",
                    desc: "Python bot that monitors critical service availability and notifies via Telegram.",
                    tech: "Python, Telegram API",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "IT DashBoard - Support Reports",
                    desc: "Visual dashboard to view SLA compliance metrics and workload.",
                    tech: "JS, Chart.js",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "AutoInstall - Config Pack",
                    desc: "Bash script to automate initial configuration of Linux workstations.",
                    tech: "Bash",
                    demo: "#",
                    repo: "#"
                },
                {
                    name: "LogParser Pro - Log Analysis",
                    desc: "Tool to quickly filter and search for errors in Windows server logs.",
                    tech: "Python, Tkinter",
                    demo: "#",
                    repo: "#"
                }
            ]
        },
        tools: {
            title: "Tools I use in IT Support"
        },
        contact: {
            title: "Contact",
            namePlaceholder: "Full Name",
            emailPlaceholder: "Email Address",
            messagePlaceholder: "Your message...",
            send: "Send Message",
            success: "Message ready! Your email app will open."
        },
        footer: {
            rights: "All rights reserved."
        }
    }
};

export default cvData;
