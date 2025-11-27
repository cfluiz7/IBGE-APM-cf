// Data management for the study platform
class StudyPlatformData {
    constructor() {
        this.storageKey = 'studyPlatformData';
        this.data = this.loadData();
    }

    // Load data from localStorage or initialize with default values
    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Default data structure
        return {
            videos: this.getDefaultVideosStructure(),
            streak: {
                currentStreak: 0,
                lastStudyDate: null
            },
            schedule: {
                hoursPerDay: 2,
                preferredDays: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta']
            },
            settings: {
                theme: 'light',
                motivationalSounds: true
            },
            user: {
                name: 'Usuário',
                totalStudyTime: 0
            }
        };
    }

    // Get default videos structure
    getDefaultVideosStructure() {
        return {
            "LÍNGUA PORTUGUESA": [
                {
                    id: "pt-001",
                    titulo: "Interpretação e Compreensão de Textos",
                    link: "https://www.youtube.com/watch?v=zodOnrgoL8U",
                    duracao: "1:02:50",
                    descricao: "Aula sobre Compreensão e Interpretação de Textos Verbais e Não Verbais, com foco na banca FGV, ministrada por Mario Tossan.",
                    status: "nao-iniciado"
                },
                {
                    id: "pt-002",
                    titulo: "Organização Estrutural dos Textos",
                    link: "https://www.youtube.com/watch?v=r9v0i963v_k",
                    duracao: "06:43",
                    descricao: "Aula completa sobre a estrutura tripartite dos textos (Introdução, Desenvolvimento e Conclusão) e a diferença para diversos gêneros textuais.",
                    status: "nao-iniciado"
                },
                {
                    id: "pt-003",
                    titulo: "Coesão e Coerência",
                    link: "https://www.youtube.com/watch?v=f1vCAm294i8",
                    duracao: "58:49",
                    descricao: "Aula sobre Coesão e Coerência (referencial, por substituição, lexical e sequencial) com foco em questões de concurso, ministrada pelo Prof. Álvaro Ferreira.",
                    status: "nao-iniciado"
                },
                {
                    id: "pt-004",
                    titulo: "Modos de Organização do Discurso",
                    link: "https://www.youtube.com/watch?v=GkF9rlI9Qsc",
                    duracao: "02:47",
                    descricao: "Resumo introdutório sobre os 5 Modos de Organização do Discurso (Narração, Descrição, Exposição, Argumentação e Injunção), ministrado pela Professora Hanna.",
                    status: "nao-iniciado"
                },
                {
                    id: "pt-005",
                    titulo: "Tipos de Textos",
                    link: "https://www.youtube.com/watch?v=h0CKy8IFxh4",
                    duracao: "58:41",
                    descricao: "Aula completa sobre Tipos Textuais (Narrativo, Descritivo, Dissertativo, Expositivo e Injuntivo), que englobam os tipos do edital (informativo, publicitário, normativo, didático), ministrada pelo Prof. Álvaro Ferreira.",
                    status: "nao-iniciado"
                },
                {
                    id: "pt-006",
                    titulo: "Textos Literários e Não Literários",
                    link: "https://www.youtube.com/watch?v=zodOnrgoL8U",
                    duracao: "1:02:50",
                    descricao: "Aula sobre a diferença entre Textos Literários e Não Literários, com foco na banca FGV, ministrada por Mario Tossan.",
                    status: "nao-iniciado"
                }
            ],
            "RACIOCÍNIO LÓGICO MATEMÁTICO": [
                {
                    id: "rlm-001",
                    titulo: "Proposições Lógicas",
                    link: "https://www.youtube.com/watch?v=7a9ve2MEOWc",
                    duracao: "58:49",
                    descricao: "Aula introdutória sobre Proposições Lógicas, o que são e o que não são, com o Prof. Felippe Loureiro. Primeira parte de uma série que cobre o tema.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-002",
                    titulo: "Conectivos e Tabela Verdade",
                    link: "https://www.youtube.com/watch?v=7a9ve2MEOWc",
                    duracao: "2:04:05",
                    descricao: "Continuação da aula sobre Raciocínio Lógico, abordando Conectivos e Tabela Verdade.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-003",
                    titulo: "Teoria dos Conjuntos e Diagramas de Venn",
                    link: "https://www.youtube.com/watch?v=J-uyfcd-7D4",
                    duracao: "1:00:23",
                    descricao: "Aula completa sobre Teoria dos Conjuntos e Diagramas de Venn, com foco na banca FGV, ministrada pelo canal Matemática BRUTA!.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-004",
                    titulo: "Números Inteiros, Racionais e Reais",
                    link: "https://www.youtube.com/watch?v=XytTpK-kyXM",
                    duracao: "45:30",
                    descricao: "Aula sobre Números Inteiros, Racionais e Reais e suas operações, com foco em questões de concurso.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-005",
                    titulo: "Porcentagem",
                    link: "https://www.youtube.com/watch?v=6JAM0hbVXCw",
                    duracao: "52:15",
                    descricao: "Aula do Felippe Loureiro sobre Porcentagem para o IBGE, com teoria e questões práticas.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-006",
                    titulo: "Juros Simples e Compostos",
                    link: "https://www.youtube.com/watch?v=yavP8iyYQH0",
                    duracao: "29:27",
                    descricao: "Resolução de questões da banca FGV sobre Juros Simples e Juros Compostos, com o Prof. Dyego Negromonte.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-007",
                    titulo: "Proporcionalidade Direta e Inversa",
                    link: "https://www.youtube.com/watch?v=ejKPFwC5smA",
                    duracao: "58:49",
                    descricao: "Aula completa sobre Proporcionalidade Direta e Inversa (Regra de Três Simples e Composta), com foco na banca FGV, ministrada pelo Projeto Fox.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-008",
                    titulo: "Medidas de Comprimento, Área, Volume, Massa e Tempo",
                    link: "https://www.youtube.com/watch?v=zCFZpZ712ug",
                    duracao: "18:14",
                    descricao: "Resolução de exercícios sobre Medidas de comprimento, área, volume e tempo, com o Prof. Laércio Vasconcelos.",
                    status: "nao-iniciado"
                },
                {
                    id: "rlm-009",
                    titulo: "Estrutura Lógica de Relações Arbitrárias",
                    link: "https://www.youtube.com/watch?v=0t34-84y_lM",
                    duracao: "45:32",
                    descricao: "Aula completa sobre Associações Lógicas (Estrutura lógica de relações arbitrárias), com teoria e questões, utilizando a 'Técnica do Risca'.",
                    status: "nao-iniciado"
                }
            ],
            "ÉTICA NO SERVIÇO PÚBLICO": [
                {
                    id: "etica-001",
                    titulo: "Código de Ética do IBGE - Aula Completa",
                    link: "https://www.youtube.com/watch?v=uqzLgPcKo2c",
                    duracao: "58:49",
                    descricao: "Aula completa sobre o Código de Ética do IBGE, com teoria e resolução de 50 questões, ministrada pelo Prof. Petronio Castro.",
                    status: "nao-iniciado"
                }
            ],
            "GEOGRAFIA": [
                {
                    id: "geo-001",
                    titulo: "Noções Básicas de Cartografia",
                    link: "https://www.youtube.com/watch?v=sibUCBSJs18",
                    duracao: "56:31",
                    descricao: "Aula sobre Noções básicas de cartografia, com foco em orientação e coordenadas geográficas, para o concurso IBGE APM.",
                    status: "nao-iniciado"
                },
                {
                    id: "geo-002",
                    titulo: "Cartografia Completa para o IBGE",
                    link: "https://www.youtube.com/watch?v=J_7_y_4t18c",
                    duracao: "15:41",
                    descricao: "Aula completa sobre Cartografia, abordando Leitura de Mapas, Elementos, Tipos de Mapas, Coordenadas Geográficas e Projeções Cartográficas.",
                    status: "nao-iniciado"
                },
                {
                    id: "geo-003",
                    titulo: "Coordenadas Geográficas",
                    link: "https://www.youtube.com/watch?v=Pgw4DiOT2AU",
                    duracao: "54:04",
                    descricao: "Sessão de estudos sobre Paralelos, Latitudes, Meridianos e Longitudes para o concurso IBGE APM.",
                    status: "nao-iniciado"
                },
                {
                    id: "geo-004",
                    titulo: "Escala Numérica e Escala Gráfica",
                    link: "https://www.youtube.com/watch?v=7lmFdmEQo7c",
                    duracao: "40:13",
                    descricao: "Aula sobre Escala Numérica e Escala Gráfica, com foco em cálculo e conversão de unidades, para o concurso IBGE APM.",
                    status: "nao-iniciado"
                }
            ],
            "NOÇÕES DE INFORMÁTICA": [
                {
                    id: "info-001",
                    titulo: "Sistema Operacional Windows",
                    link: "https://www.youtube.com/watch?v=5Z2ElSErMKk",
                    duracao: "1:15:30",
                    descricao: "Aula sobre Noções do Sistema Operacional Windows (10 e 11), com foco em atalhos de teclado e funcionalidades, para concursos da banca FGV.",
                    status: "nao-iniciado"
                },
                {
                    id: "info-002",
                    titulo: "Microsoft Excel 365",
                    link: "https://www.youtube.com/watch?v=w3y7p4hWSFg",
                    duracao: "18:12",
                    descricao: "Aula sobre Noções do programa Microsoft Excel 365, com foco em atalhos de teclado e funções, para concursos da banca FGV.",
                    status: "nao-iniciado"
                }
            ]
        };
    }

    // Get all data
    getAllData() {
        return this.data;
    }

    // Get videos by subject
    getVideosBySubject(subject) {
        return this.data.videos[subject] || [];
    }

    // Get all subjects
    getSubjects() {
        return Object.keys(this.data.videos);
    }

    // Update video status
    updateVideoStatus(subject, videoId, status) {
        const videos = this.data.videos[subject];
        if (videos) {
            const video = videos.find(v => v.id === videoId);
            if (video) {
                video.status = status;
                this.saveData();
            }
        }
    }

    // Get overall progress
    getOverallProgress() {
        let total = 0;
        let completed = 0;
        
        for (const subject in this.data.videos) {
            const videos = this.data.videos[subject];
            total += videos.length;
            completed += videos.filter(v => v.status === 'concluido').length;
        }
        
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    }

    // Get subject progress
    getSubjectProgress(subject) {
        const videos = this.data.videos[subject];
        if (!videos || videos.length === 0) return 0;
        
        const completed = videos.filter(v => v.status === 'concluido').length;
        return Math.round((completed / videos.length) * 100);
    }

    // Update user data
    updateUser(name) {
        this.data.user.name = name;
        this.saveData();
    }

    // Update settings
    updateSettings(settings) {
        this.data.settings = { ...this.data.settings, ...settings };
        this.saveData();
    }

    // Update schedule
    updateSchedule(schedule) {
        this.data.schedule = { ...this.data.schedule, ...schedule };
        this.saveData();
    }

    // Save data to localStorage
    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    }
}

// Initialize global instance
window.studyData = new StudyPlatformData();
