import { useState } from "react";
import "./App.css";
import logoImg from "./assets/images/logo.png";

const allQuotes = [
   {
      id: 1,
      name: "Motivação",
      quotes: [
         "Acredite em si mesmo e você será imparável.",
         "Cada dia é uma nova oportunidade para brilhar.",
         "Se você pode sonhar, pode realizar.",
         "A persistência leva ao sucesso.",
         "A jornada mais longa começa com um único passo.",
         "Sua determinação é sua maior força.",
         "O sucesso é a soma de pequenos esforços diários.",
         "Não limite os seus desafios, desafie os seus limites.",
         "Grandes mudanças começam with pequenas atitudes.",
         "Erros são provas de que você está a tentar.",
         "O seu único limite é a sua própria mente.",
         "Foque no progresso, não na perfection.",
         "A chave do sucesso é começar antes de estar pronto.",
         "A motivação coloca-o a andar, o hábito faz-lhe continuar.",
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
         "Só existem dois problemas difíceis na programação: escolher nomes e atualizar o cache.",
         "O cérebro é uma excelente aplicação, pena que o meu faça crash à segunda-feira.",
         "Dormir é para os fracos. Os fortes ficam a caçar um ponto e vírgula até às 4 da manhã.",
         "Um programador nunca erra. Foi o utilizador que usou a aplicação de forma criativa.",
         "Não sei o que fiz para o código funcionar, por isso não lhe vou tocar mais.",
      ],
   },
   {
      id: 3,
      name: "Bem estar",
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
         "Slow down. Não precisas de correr para chegar onde a tua alma já está.",
         "Aprecia as pequenas coisas da vida; um dia vais olhar para trás e ver que eram grandes.",
      ],
   },
];

function App() {
   const [quoteText, setQuoteText] = useState("");
   const [category, setCategory] = useState(0);
   const [animate, setAnimate] = useState(false);
   const [copied, setCopied] = useState(false);

   function handleGenerateQuote() {
      const categoryQuotes = allQuotes[category].quotes;
      const randomNumber = Math.floor(Math.random() * categoryQuotes.length);

      setAnimate(false);
      setCopied(false);

      setTimeout(() => {
         setQuoteText(`"${categoryQuotes[randomNumber]}"`);
         setAnimate(true);
      }, 50);
   }

   function handleCopyQuote() {
      navigator.clipboard.writeText(quoteText.replace(/"/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   }

   return (
      <div className="container">
         <div className="logo">
            <img src={logoImg} alt="Quotes Logo" />
         </div>

         <h2>Categorias</h2>

         <section className="category-area">
            {allQuotes.map((item, index) => (
               <button
                  key={item.id}
                  className={`btn-category ${index === category ? "active" : ""}`}
                  onClick={() => {
                     setCategory(index);
                     setQuoteText("");
                     setAnimate(false);
                  }}
               >
                  {item.name}
               </button>
            ))}
         </section>

         <button className="btn-generator" onClick={handleGenerateQuote}>
            Gerar frase
         </button>

         {quoteText !== "" && (
            <div className={`quote-box ${animate ? "fade-in" : ""}`}>
               <p className="quote-text">{quoteText}</p>
               <button className="btn-copy" onClick={handleCopyQuote}>
                  {copied ? "Copiado! ✓" : "Copiar Frase"}
               </button>
            </div>
         )}
      </div>
   );
}

export default App;
