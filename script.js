const { useState, useEffect, useMemo } = React;

// --- DADOS DO CURSO (VERSÃO COM RESPOSTAS REEMBARALHADAS) ---
const courseData = [
    {
        id: 'm1',
        title: 'Módulo Único: Letramento Digital',
        description: 'Teste seus conhecimentos sobre segurança, golpes e cidadania digital em um único desafio.',
        lessons: [], // Removemos as "aulas", o quiz é a única atividade
        quiz: {
            id: 'q1', type: 'quiz', icon: 'fa-graduation-cap', title: 'Iniciar Teste',
            questions: [
                {
                    // Resposta movida para C
                    question: 'O que é letramento digital?',
                    options: [{ text: 'Saber programar aplicativos' }, { text: 'Comprar produtos online' }, { text: 'Usar a internet com segurança e responsabilidade' }, { text: 'Aprender alfabetização online' }],
                    answer: 'Usar a internet com segurança e responsabilidade',
                    feedback: 'Letramento digital é sobre usar a tecnologia de forma crítica, segura e responsável.'
                },
                {
                    // Resposta movida para D
                    question: 'Qual é um dos principais motivos para ensinar segurança digital a jovens e idosos?',
                    options: [{ text: 'Para aprender a criar sites' }, { text: 'Para aumentar seguidores nas redes' }, { text: 'Nenhuma das opções' }, { text: 'Para proteger contra golpes online' }],
                    answer: 'Para proteger contra golpes online',
                    feedback: 'A proteção contra golpes, phishing e desinformação é um pilar da segurança digital.'
                },
                {
                    // Resposta mantida em B
                    question: 'Como as fake news geralmente se espalham?',
                    options: [{ text: 'Por e-mails oficiais' }, { text: 'Por redes sociais e mensagens' }, { text: 'Por sites de bancos' }, { text: 'Por jogos online' }],
                    answer: 'Por redes sociais e mensagens',
                    feedback: 'A velocidade do compartilhamento em redes sociais é o que potencializa as fake news.'
                },
                {
                    // Resposta mantida em A
                    question: 'Como verificar se uma notícia online é confiável?',
                    options: [{ text: 'Checar a fonte e comparar com sites confiáveis' }, { text: 'Acreditar se tiver muitas curtidas' }, { text: 'Clicar em todos os links da notícia' }, { text: 'Acreditar se a maioria dos comentários concordarem' }],
                    answer: 'Checar a fonte e comparar com sites confiáveis',
                    feedback: 'Checar a fonte (quem escreveu) e comparar com a imprensa profissional é a melhor tática.'
                },
                {
                    // Resposta movida para C
                    question: 'O que jovens devem evitar ao usar redes sociais?',
                    options: [{ text: 'Postar fotos de viagens' }, { text: 'Seguir novos amigos' }, { text: 'Compartilhar senhas ou dados pessoais' }, { text: 'Postar storys' }],
                    answer: 'Compartilhar senhas ou dados pessoais',
                    feedback: 'Dados pessoais e senhas nunca devem ser compartilhados, pois podem ser usados para golpes.'
                },
                {
                    // Resposta movida para D
                    question: 'O que é phishing?',
                    options: [{ text: 'Um tipo de jogo online' }, { text: 'Um aplicativo de segurança' }, { text: 'Todas as alternativas' }, { text: 'Uma tentativa de roubar dados pessoais por mensagens falsas' }],
                    answer: 'Uma tentativa de roubar dados pessoais por mensagens falsas',
                    feedback: 'É uma "pescaria" de dados, onde golpistas fingem ser uma empresa confiável.'
                },
                {
                    // Resposta mantida em A
                    question: 'Qual é um sinal de um e-mail com phishing?',
                    options: [{ text: 'Email com pedidos urgentes para clicar em links' }, { text: 'Email sobre notícias falsas' }, { text: 'Email com um convite para um evento' }, { text: 'Nenhuma das alternativas' }],
                    answer: 'Email com pedidos urgentes para clicar em links',
                    feedback: 'O senso de urgência ("Sua conta será bloqueada") é uma tática comum para fazer você agir sem pensar.'
                },
                {
                    // Resposta mantida em B
                    question: 'O que fazer ao receber um link suspeito pedindo dados bancários?',
                    options: [{ text: 'Clicar e fornecer os dados' }, { text: 'Ignorar ou denunciar a mensagem' }, { text: 'Compartilhar com amigos' }, { text: 'Todas as alternativas' }],
                    answer: 'Ignorar ou denunciar a mensagem',
                    feedback: 'Nunca clique. O ideal é apagar e, se possível, denunciar como spam ou phishing.'
                },
                {
                    // Resposta movida para C
                    question: 'Por que idosos podem ser vulneráveis a golpes digitais?',
                    options: [{ text: 'Nunca usam a internet' }, { text: 'Sempre usam antivírus' }, { text: 'Confiam em mensagens sem verificar' }, { text: 'Nenhuma das alternativas' }],
                    answer: 'Confiam em mensagens sem verificar',
                    feedback: 'Muitas vezes, por terem menos familiaridade com a "malícia" digital, acabam confiando mais facilmente.'
                },
                {
                    // Resposta movida para D
                    question: 'Qual problema tem feito os jovens estarem mais expostos online?',
                    options: [{ text: 'Não usam a internet com frequência' }, { text: 'Sempre usam senhas seguras' }, { text: 'Estudam através da internet' }, { text: 'Passam muito tempo nas redes sociais' }],
                    answer: 'Passam muito tempo nas redes sociais',
                    feedback: 'A superexposição aumenta a "pegada digital" e a chance de encontrar riscos ou compartilhar dados em excesso.'
                },
                {
                    // Resposta mantida em A
                    question: 'O que pode acontecer em um vazamento de dados?',
                    options: [{ text: 'Suas senhas podem ser roubadas' }, { text: 'Seu celular fica mais lento' }, { text: 'Você perde seguidores da conta' }, { text: 'Sua conta é excluída' }],
                    answer: 'Suas senhas podem ser roubadas',
                    feedback: 'Vazamentos expõem dados como senhas, e-mails e telefones, que são usados para outros golpes.'
                },
                
                {
                    // Resposta mantida em B
                    question: 'Qual é a característica MAIS importante de uma senha forte?',
                    options: [{ text: 'Ter o nome do seu pet' }, { text: 'Ser longa, complexa e única para cada site' }, { text: 'Ser fácil de lembrar, como "123456"' }, { text: 'Mudar ela rigorosamente todo dia' }],
                    answer: 'Ser longa, complexa e única para cada site',
                    feedback: 'Senhas longas e complexas (com letras, números e símbolos) que não são repetidas em outros sites são as mais difíceis de quebrar.'
                },
                {
                    // Resposta movida para D
                    question: 'O que é "Autenticação de Dois Fatores" (2FA)?',
                    options: [{ text: 'Ter duas senhas diferentes para a mesma conta' }, { text: 'Um sistema de antivírus pago que verifica duas vezes' }, { text: 'Duas perguntas de segurança secretas' }, { text: 'Uma senha (algo que você sabe) e um segundo código (algo que você tem, ex: celular)' }],
                    answer: 'Uma senha (algo que você sabe) e um segundo código (algo que você tem, ex: celular)',
                    feedback: '2FA adiciona uma camada extra de segurança. Mesmo que alguém saiba sua senha (fator 1), precisará do código do seu celular (fator 2).'
                },
                {
                    // Resposta mantida em C
                    question: 'Você recebe um SMS do seu banco dizendo "Sua conta foi bloqueada, clique aqui para reativar: [link]". Qual a ação mais segura?',
                    options: [{ text: 'Clicar no link rapidamente para resolver o problema' }, { text: 'Responder o SMS perguntando o que aconteceu' }, { text: 'Ignorar o SMS e acessar o app ou site oficial digitando o endereço' }, { text: 'Ligar para o número que enviou o SMS' }],
                    answer: 'Ignorar o SMS e acessar o app ou site oficial digitando o endereço',
                    feedback: 'Isso é um golpe de phishing. Bancos nunca pedem dados ou reativação por links em SMS. Sempre acesse pelos canais oficiais que você já conhece.'
                },
                {
                    // Resposta movida para C
                    question: 'O que é sua "pegada digital"?',
                    options: [{ text: 'A marca do seu dedo na tela do celular' }, { text: 'Um vírus que te segue em diferentes sites' }, { text: 'O rastro de dados que você deixa online (posts, buscas, curtidas)' }, { text: 'O número total de seguidores que você possui' }],
                    answer: 'O rastro de dados que você deixa online (posts, buscas, curtidas)',
                    feedback: 'Tudo o que você faz (posts, curtidas, buscas, logins) cria um "rastro" de dados que forma sua pegada digital e sua reputação online.'
                },
                {
                    // Resposta mantida em B
                    question: 'Por que a maioria dos aplicativos de redes sociais são "gratuitos"?',
                    options: [{ text: 'Porque são mantidos por doações de usuários' }, { text: 'Porque o "produto" são os seus dados, usados para vender anúncios direcionados' }, { text: 'Porque eles não têm custos para operar' }, { text: 'Porque são um serviço público essencial' }],
                    answer: 'Porque o "produto" são os seus dados, usados para vender anúncios direcionados',
                    feedback: 'Se você não paga pelo produto, muitas vezes você é o produto. Essas empresas coletam seus dados para entender seu comportamento e vender publicidade.'
                },
                {
                    // Resposta movida para C
                    question: 'O que significa "criptografia de ponta-a-ponta" em aplicativos de mensagem?',
                    options: [{ text: 'Que a empresa pode ler suas mensagens para verificar segurança' }, { text: 'Que suas mensagens são salvas em um arquivo de texto simples' }, { text: 'Que apenas você e a pessoa com quem conversa podem ler as mensagens' }, { text: 'Que as mensagens se apagam sozinhas após 24 horas' }],
                    answer: 'Que apenas você e a pessoa com quem conversa podem ler as mensagens',
                    feedback: 'A criptografia "embaralha" a mensagem, e apenas o dispositivo de origem e o de destino têm a "chave" para desembaralhar e ler.'
                },
                {
                    // Resposta mantida em B
                    question: 'Qual a principal diferença entre Desinformação (Disinformation) e Má-informação (Misinformation)?',
                    options: [{ text: 'Não há diferença, são a mesma coisa' }, { text: 'Desinformação é uma mentira criada de propósito para enganar; Má-informação é compartilhar algo falso sem saber' }, { text: 'Desinformação é um erro honesto; Má-informação é a mentira intencional' }, { text: 'Má-informação é sempre sobre política, Desinformação é sobre saúde' }],
                    answer: 'Desinformação é uma mentira criada de propósito para enganar; Má-informação é compartilhar algo falso sem saber',
                    feedback: 'Desinformação é a mentira intencional, criada para manipular. Má-informação é o ato de compartilhar algo falso, mesmo acreditando ser verdade.'
                },
                {
                    // Resposta mantida em C
                    question: 'O que é uma "bolha de filtro" (ou bolha social)?',
                    options: [{ text: 'Um novo tipo de rede social mais segura' }, { text: 'Um antivírus que filtra quem pode ver seu perfil' }, { text: 'Quando o algoritmo só mostra conteúdos que você já concorda, te isolando de opiniões diferentes' }, { text: 'Um grupo privado apenas para amigos próximos' }],
                    answer: 'Quando o algoritmo só mostra conteúdos que você já concorda, te isolando de opiniões diferentes',
                    feedback: 'Os algoritmos tendem a mostrar mais do que você gosta, criando uma "bolha" que reforça suas visões e limita a exposição a ideias divergentes.'
                },
                {
                    // Resposta movida para D
                    question: 'O que é "Netiqueta"?',
                    options: [{ text: 'Um software de segurança para redes' }, { text: 'O nome técnico do algoritmo de redes sociais' }, { text: 'Um tipo de golpe online' }, { text: 'O conjunto de regras de boa educação e etiqueta ao se comunicar na internet' }],
                    answer: 'O conjunto de regras de boa educação e etiqueta ao se comunicar na internet',
                    feedback: 'É a "etiqueta da net", como evitar escrever em caixa alta (que parece grito), respeitar opiniões e não espalhar boatos.'
                },
                {
                    // Resposta mantida em B
                    question: 'Você recebe uma oferta de emprego "fácil" pelo WhatsApp, prometendo ganhar R$ 500 por dia só para "curtir vídeos". O que isso provavelmente é?',
                    options: [{ text: 'Uma oportunidade de emprego real e moderna' }, { text: 'Um golpe para roubar seus dados ou pedir um "pagamento inicial" para liberar o trabalho' }, { text: 'Um programa de marketing de uma grande empresa' }, { text: 'Um convite para ser um influenciador digital' }],
                    answer: 'Um golpe para roubar seus dados ou pedir um "pagamento inicial" para liberar o trabalho',
                    feedback: 'Ofertas fáceis e com ganhos muito altos são táticas comuns de golpes. Eles geralmente pedem dinheiro para "cadastro" ou roubam seus dados.'
                },
                {
                    // Resposta movida para C
                    question: 'O que é um "Software Malicioso" (Malware)?',
                    options: [{ text: 'Qualquer programa de computador que você não goste de usar' }, { text: 'Um aplicativo que trava muito no celular' }, { text: 'Um programa criado para causar danos, como vírus, spyware (espião) ou ransomware' }, { text: 'Um site de fake news' }],
                    answer: 'Um programa criado para causar danos, como vírus, spyware (espião) ou ransomware',
                    feedback: 'Malware é o termo geral para qualquer software feito com intenção maliciosa, seja para roubar dados (spyware), criptografar e pedir resgate (ransomware) ou se espalhar (vírus).'
                },
                {
                    // Resposta mantida em C
                    question: 'O que é "Engenharia Social" no contexto de golpes?',
                    options: [{ text: 'Um curso de faculdade sobre redes sociais' }, { text: 'Um projeto social para incluir pessoas no mundo digital' }, { text: 'A arte de manipular psicologicamente as pessoas para que elas entreguem informações confidenciais' }, { text: 'Um programa de computador que organiza seus contatos' }],
                    answer: 'A arte de manipular psicologicamente as pessoas para que elas entreguem informações confidenciais',
                    feedback: 'É o golpe que não ataca o computador, mas sim a pessoa. O golpista usa persuasão, urgência ou se passa por alguém confiável para fazer a vítima dar a senha.'
                }
            ]
        }
    }
];


// --- COMPONENTES ---

function HomePage({ onStart }) {
    return (
        <div className="homepage">
            <h1>Bem-vindo à sua <span>Jornada Digital</span>.</h1>
            <p>Teste seus conhecimentos sobre Letramento Digital. Responda o questionário para navegar no mundo online com mais confiança e segurança.</p>
            <button className="btn btn-cta" onClick={onStart}>Começar o Teste</button>
        </div>
    );
}

function ModuleSelectionPage({ modules, onSelectModule }) {
    return (
        <div className="module-selection-page container">
            <h2>Teste de Conhecimento</h2>
            <div className="module-grid">
                {modules.map(module => (
                    <div key={module.id} className="module-card">
                        <h3>{module.title}</h3>
                        <p>{module.description}</p>
                        <button className="btn btn-cta" onClick={() => onSelectModule(module.id)}>Acessar Módulo</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

// =================================================================
// COMPONENTE QUIZVIEW (COM LÓGICA DE "TENTE NOVAMENTE")
// =================================================================
function QuizView({ quiz, onComplete }) {
    const [index, setIndex] = useState(0); // Qual pergunta está sendo vista
    const [userAnswers, setUserAnswers] = useState(new Array(quiz.questions.length).fill(null)); // Array para salvar todas as respostas
    const [showResults, setShowResults] = useState(false); // Mostrar tela de resultados
    
    const question = quiz.questions[index];
    const currentSelection = userAnswers[index]; // Resposta salva para esta pergunta
    const isAnswered = currentSelection !== null; // Se esta pergunta já foi respondida
    const isCorrect = isAnswered ? currentSelection === question.answer : null; // Se a resposta salva está correta

    // Salva a resposta do usuário no array
    const handleSelect = (choice) => {
        const newAnswers = [...userAnswers];
        newAnswers[index] = choice;
        setUserAnswers(newAnswers);
    };

    // Vai para a próxima pergunta ou mostra os resultados
    const handleNext = () => {
        if (index < quiz.questions.length - 1) {
            setIndex(prev => prev + 1);
        } else {
            setShowResults(true); // Fim do quiz
        }
    };

    // Volta para a pergunta anterior
    const handlePrevious = () => {
        if (index > 0) {
            setIndex(prev => prev - 1);
        }
    };

    // 1. TELA DE RESULTADOS E REVISÃO
    if (showResults) {
        // Calcula o score final
        const finalScore = userAnswers.reduce((score, answer, i) => {
            return answer === quiz.questions[i].answer ? score + 1 : score;
        }, 0);

        return (
            <div className="quiz-results">
                <h2>Quiz Finalizado!</h2>
                <h3>Sua pontuação: {finalScore} de {quiz.questions.length}</h3>
                <p>Confira a revisão das suas respostas:</p>
                
                <div className="quiz-review">
                    {quiz.questions.map((q, i) => {
                        const userAnswer = userAnswers[i];
                        const isUserCorrect = userAnswer === q.answer;
                        
                        return (
                            <div key={i} className={`review-item ${isUserCorrect ? 'review-correct' : 'review-incorrect'}`}>
                                <h4>{i + 1}. {q.question}</h4>
                                <p><strong>Sua resposta:</strong> <span className="user-answer">{userAnswer || 'Não respondida'}</span></p>
                                
                                {!isUserCorrect && (
                                    <p><strong>Resposta correta:</strong> <span className="correct-answer">{q.answer}</span></p>
                                )}
                                
                                <p className="review-feedback"><strong>Explicação:</strong> {q.feedback}</p>
                            </div>
                        );
                    })}
                </div>
                
                <button className="btn btn-cta" onClick={() => onComplete(quiz.id, finalScore * 10)}>
                    Voltar ao Início
                </button>
            </div>
        );
    }

    // 2. TELA DE PERGUNTAS (PADRÃO)
    return (
        <div className="quiz-view">
            <p>Pergunta {index + 1} de {quiz.questions.length}</p>
            <h3 className="game-question">{question.question}</h3>
            
            <div className="game-options">
                {question.options.map((opt) => (
                    <button 
                        key={opt.text} 
                        onClick={() => handleSelect(opt.text)} 
                        className={`btn ${
                            (isCorrect && currentSelection === opt.text) ? 'correct' : ''
                        } ${
                            (isCorrect === false && currentSelection === opt.text) ? 'selected' : ''
                        }`}
                    >
                        {opt.text}
                    </button>
                ))}
            </div>
            
            {isAnswered && (
                <div className={`game-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}>
                    {isCorrect ? (
                        <>
                            <strong>Correto!</strong> {question.feedback}
                        </>
                    ) : (
                        <>
                            <strong>Incorreto.</strong> Tente outra vez ou pule para a próxima.
                        </>
                    )}
                </div>
            )}

            <div className="quiz-navigation">
                <button 
                    className="btn btn-secondary" 
                    onClick={handlePrevious} 
                    disabled={index === 0}
                >
                    <i className="fas fa-arrow-left"></i> Anterior
                </button>

                <button className="btn btn-cta" onClick={handleNext}>
                    {index < quiz.questions.length - 1 ? 'Próxima' : 'Ver Resultados'}
                    <i className="fas fa-arrow-right" style={{marginLeft: '8px'}}></i>
                </button>
            </div>
        </div>
    );
}
// =================================================================
// FIM DO COMPONENTE QUIZVIEW
// =================================================================


function CourseLayout({ courseData, activeModuleId, onBack, userProgress, onCompleteLesson, onCompleteQuiz }) {
    const [activeContentId, setActiveContentId] = useState(null);
    const activeModule = useMemo(() => courseData.find(m => m.id === activeModuleId), [courseData, activeModuleId]);
    
    useEffect(() => {
        if (activeModule && activeModule.lessons.length > 0) {
            setActiveContentId(activeModule.lessons[0].id);
        } else if (activeModule && activeModule.quiz) {
            setActiveContentId(activeModule.quiz.id);
        }
    }, [activeModule]);

    const moduleActivities = useMemo(() => {
        if (!activeModule) return [];
        return [...activeModule.lessons, activeModule.quiz].filter(Boolean);
    }, [activeModule]);

    const activeContent = useMemo(() => moduleActivities.find(act => act.id === activeContentId), [activeContentId, moduleActivities]);

    if (!activeModule || !activeContent) return <div>Carregando...</div>;

    const isCompleted = (item) => 'questions' in item ? userProgress.completedQuizzes.has(item.id) : userProgress.completedLessons.has(item.id);

    return (
        <div>
            <header className="course-header">
                <button className="btn-back" onClick={onBack}><i className="fas fa-arrow-left"></i> Voltar</button>
                <h2>{activeModule.title}</h2>
            </header>
            <div className="course-layout">
                <aside className="sidebar-nav">
                    <ul className="nav-list">
                        {moduleActivities.map((item, index) => (
                            <li key={item.id} className={`nav-item ${activeContentId === item.id ? 'active' : ''} ${isCompleted(item) ? 'completed' : ''}`}
                                onClick={() => setActiveContentId(item.id)}>
                                <span className="nav-icon"><i className={`fas ${item.icon}`}></i></span>
                                <span className="nav-title">{`${String(index + 1).padStart(2, '0')}. ${item.title}`}</span>
                            </li>
                        ))}
                    </ul>
                </aside>
                <main className="content-area">
                    {'questions' in activeContent
                        ? <QuizView quiz={activeContent} onComplete={onCompleteQuiz} />
                        : <LessonView lesson={activeContent} onComplete={onCompleteLesson} />}
                </main>
            </div>
        </div>
    );
}

function App() {
    const [view, setView] = useState('home');
    const [activeModuleId, setActiveModuleId] = useState(null);
    const [userProgress, setUserProgress] = useState(() => {
        const savedProgress = localStorage.getItem('userProgressV5');
        return savedProgress
            ? JSON.parse(savedProgress, (key, value) => ['completedLessons', 'completedQuizzes'].includes(key) ? new Set(value) : value)
            : { points: 0, completedLessons: new Set(), completedQuizzes: new Set() };
    });

    useEffect(() => {
        localStorage.setItem('userProgressV5', JSON.stringify(userProgress, (key, value) => value instanceof Set ? [...value] : value));
    }, [userProgress]);

    const handleCompleteLesson = (lessonId) => {
        if (!userProgress.completedLessons.has(lessonId)) {
            setUserProgress(prev => ({...prev, completedLessons: new Set(prev.completedLessons).add(lessonId), points: prev.points + 10}));
        }
    };
    
    const handleCompleteQuiz = (quizId, points) => {
         if (!userProgress.completedQuizzes.has(quizId)) {
            setUserProgress(prev => ({...prev, completedQuizzes: new Set(prev.completedQuizzes).add(quizId), points: prev.points + points}));
        }
         setView('moduleSelection');
         setActiveModuleId(null);
    }
    
    const handleSelectModule = (moduleId) => {
        setActiveModuleId(moduleId);
        setView('course');
    };
    
    const handleBackToModules = () => {
        setView('moduleSelection');
        setActiveModuleId(null);
    }
    
    switch (view) {
        case 'course':
            return <CourseLayout courseData={courseData} activeModuleId={activeModuleId} onBack={handleBackToModules} userProgress={userProgress} onCompleteLesson={handleCompleteLesson} onCompleteQuiz={handleCompleteQuiz} />;
        case 'moduleSelection':
            return <ModuleSelectionPage modules={courseData} onSelectModule={handleSelectModule} />;
        case 'home':
        default:
            return <HomePage onStart={() => setView('moduleSelection')} />;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);