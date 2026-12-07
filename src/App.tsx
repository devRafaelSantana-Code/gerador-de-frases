import { useState, useRef, useEffect } from "react";
import "./App.css";
import logoImg from "./assets/images/logo.png";

interface Category {
   id: number;
   name: string;
   quotes: string[];
}

const CATEGORIES: Category[] = [
   {
      id: 1,
      name: "Motivação",
      quotes: [
         "Acredite em si mesmo e será imparável.",
         "Cada dia é uma nova oportunidade para brilhar.",
         "Se pode sonhar, pode realizar.",
         "A persistência leva ao sucesso.",
         "A jornada mais longa começa com um único passo.",
         "A sua determinação é a sua maior força.",
         "O sucesso é a soma de pequenos esforços diários.",
         "Não limite os seus desafios, desafie os seus limites.",
         "Grandes mudanças começam com pequenas atitudes.",
         "Erros são provas de que está a tentar.",
         "O seu único limite é a sua própria mente.",
         "Foque no progresso, não na perfeição.",
         "A chave do sucesso é começar antes de estar pronto.",
         "A motivação coloca-o a andar, o hábito fá-lo continuar.",
         "Hoje é o dia perfeito para fazer acontecer.",
      ],
   },
   {
      id: 2,
      name: "Humor",
      quotes: [
         "Não sou preguiçoso, estou apenas em modo de poupança de energia.",
         "O meu código funciona à primeira. E isso assusta-me muito.",
         "Na minha máquina funciona.",
         "Existem 10 tipos de pessoas no mundo: as que entendem binário e as que não.",
         "O Wi-Fi de casa é como a paciência: às vezes cai do nada.",
         "Eu não preciso de terapia, só preciso que o meu código compile.",
         "Diz-me com quem andas e eu dir-te-ei se levas o computador atrás.",
         "Café: o combustível oficial para transformar cafeína em linhas de código.",
         "Apagar código antigo dá a mesma paz de espírito que limpar o quarto.",
         "A minha vida está a precisar de um Ctrl+Z urgente.",
         "Só existem dois problemas difíceis na programação: escolher nomes e atualizar a cache.",
         "O cérebro é uma excelente aplicação, pena que o meu faça crash à segunda-feira.",
         "Dormir é para os fracos. Os fortes ficam a caçar um ponto e vírgula até às 4 da manhã.",
         "Um programador nunca erra. Foi o utilizador que usou a aplicação de forma criativa.",
         "Não sei o que fiz para o código funcionar, por isso não lhe vou tocar mais.",
      ],
   },
   {
      id: 3,
      name: "Bem-estar",
      quotes: [
         "O bem-estar começa no momento em que decides ser fiel a ti mesmo.",
         "Cuida do teu corpo. É o único lugar que tens para viver.",
         "Respira fundo, liberta o que não podes controlar e foca-te no agora.",
         "A saúde não é apenas o que comes, é também o que pensas e dizes.",
         "Tira um momento hoje para agradecer por tudo o que o teu corpo faz por ti.",
         "O equilíbrio não é algo que encontras, é algo que crias dia após dia.",
         "Permite-te descansar. Pausar também é parte do progresso.",
         "Pequenos hábitos diários de autocuidado geram grandes transformações.",
         "Alimenta a tua mente com pensamentos que te tragam paz e serenidade.",
         "O teu bem-estar deve ser sempre a tua maior prioridade.",
         "Desconecta do mundo exterior por uns minutos e reconecta-te contigo.",
         "Ser saudável é uma relação de amor-próprio com a tua mente e corpo.",
         "A verdadeira riqueza é a paz de espírito e uma mente tranquila.",
         "Abranda. Não precisas de correr para chegar onde a tua alma já está.",
         "Aprecia as pequenas coisas da vida; um dia vais olhar para trás e ver que eram grandes.",
      ],
   },
];

export default function App() {
   const [selectedCategoryIndex, setSelectedCategoryIndex] =
      useState<number>(0);
   const [currentQuote, setCurrentQuote] = useState<string>("");
   const [animationKey, setAnimationKey] = useState<number>(0);
   const [isCopied, setIsCopied] = useState<boolean>(false);

   const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

   useEffect(() => {
      return () => {
         if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
         }
      };
   }, []);

   function handleSelectCategory(index: number) {
      if (index === selectedCategoryIndex) return;
      setSelectedCategoryIndex(index);
      setCurrentQuote("");
      setIsCopied(false);
   }

   function handleGenerateQuote() {
      const quotes = CATEGORIES[selectedCategoryIndex].quotes;
      const availableQuotes = quotes.filter((quote) => quote !== currentQuote);
      const randomIndex = Math.floor(Math.random() * availableQuotes.length);

      setCurrentQuote(availableQuotes[randomIndex]);
      setAnimationKey((prevKey) => prevKey + 1);
      setIsCopied(false);
   }

   async function handleCopyQuote() {
      if (!currentQuote) return;

      try {
         await navigator.clipboard.writeText(currentQuote);
         setIsCopied(true);

         if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
         }

         copyTimeoutRef.current = setTimeout(() => {
            setIsCopied(false);
         }, 2000);
      } catch (error) {
         console.error("Falha ao copiar a frase:", error);
      }
   }

   return (
      <main className="container">
         <header className="logo">
            <img src={logoImg} alt="Quotes Logo" />
         </header>

         <h2>Categorias</h2>

         <section className="category-area" aria-label="Categorias de frases">
            {CATEGORIES.map((category, index) => {
               const isActive = index === selectedCategoryIndex;
               return (
                  <button
                     key={category.id}
                     type="button"
                     aria-pressed={isActive}
                     className={`btn-category ${isActive ? "active" : ""}`}
                     onClick={() => handleSelectCategory(index)}
                  >
                     {category.name}
                  </button>
               );
            })}
         </section>

         <button
            type="button"
            className="btn-generator"
            onClick={handleGenerateQuote}
         >
            Gerar frase
         </button>

         {currentQuote && (
            <article key={animationKey} className="quote-box fade-in">
               <blockquote className="quote-text">“{currentQuote}”</blockquote>
               <button
                  type="button"
                  className="btn-copy"
                  onClick={handleCopyQuote}
               >
                  {isCopied ? "Copiado! ✓" : "Copiar Frase"}
               </button>
            </article>
         )}
      </main>
   );
}
