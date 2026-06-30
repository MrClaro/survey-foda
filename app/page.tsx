"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { people, Person } from "./data/people";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  Crown,
  MessageSquare,
  MapPin,
  User,
  Send,
  Heart,
  ArrowLeft,
  RefreshCw,
  Trophy,
  ClipboardList,
  Volume2,
  Activity,
  Zap,
  HelpCircle,
  Smile,
  ShieldCheck,
  Check,
  Share2,
  Timer,
  X,
  HeartHandshake,
  Droplets,
  Cookie,
  Camera,
} from "lucide-react";
import {
  RankedPerson,
  getRatingFeedback,
  getNpsFeedback,
  rhythmOptions,
  noiseOptions,
  climaxOptions,
  aftercareOptions,
  durationOptions,
  foreplayOptions,
  sweatOptions,
  getBadges,
  calculateDistribution,
} from "@/lib/survey";
import { PanicModeExcel } from "@/components/PanicModeExcel";
import { PickupExcuseGenerator } from "@/components/PickupExcuseGenerator";
import { PersonDetails } from "@/components/PersonDetails";
import { GoldCertificate } from "@/components/GoldCertificate";

const fetishOptions = [
  { icon: "🎭", label: "Roleplay" },
  { icon: "🔗", label: "Dominação / Submissão" },
  { icon: "🎤", label: "Dirty Talk" },
  { icon: "🌙", label: "Ao Ar Livre" },
  { icon: "🪞", label: "Frente do Espelho" },
  { icon: "👅", label: "Oral Expert" },
  { icon: "🤝", label: "Threesome / Swing" },
  { icon: "📱", label: "Com Câmera" },
  { icon: "🧣", label: "Vendado(a)" },
  { icon: "⚡", label: "Rapidinha Surpresa" },
  { icon: "🕯️", label: "Clima & Vela" },
  { icon: "👠", label: "Fetiche de Pé" },
  { icon: "🌊", label: "Na Água / Banho" },
  { icon: "🎶", label: "Com Playlist" },
  { icon: "💦", label: "Molhação Total" },
];

export default function Home() {
  const [viewMode, setViewMode] = useState<"survey" | "ranking">("survey");
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [rating, setRating] = useState<number>(10);
  const [nps, setNps] = useState<number>(10);
  const [surprisedPart, setSurprisedPart] = useState("");
  const [pleasedPart, setPleasedPart] = useState("");
  const [firstTime, setFirstTime] = useState("Sim");
  const [again, setAgain] = useState("Com certeza, já tô com saudades!");
  const [respondentName, setRespondentName] = useState("");
  const [meetingLocation, setMeetingLocation] = useState("");
  const [extraComments, setExtraComments] = useState("");

  const [rhythm, setRhythm] = useState("Normal (Com Carinho & Pegada)");
  const [noiseLevel, setNoiseLevel] = useState("Gemidos Tímidos (Hum, ah...)");
  const [climax, setClimax] = useState("Concluído com Sucesso!");
  const [aftercare, setAftercare] = useState(
    "Fez cafuné, hidratou & conversou",
  );
  const [duration, setDuration] = useState("Tempo Regulamentar (10 a 30 min)");
  const [sizeRating, setSizeRating] = useState<number>(10);
  const [foreplay, setForeplay] = useState("Completa e profissional (Beijos, toques...)");
  const [sweatLevel, setSweatLevel] = useState("Seco & Climatizado (Ar no 18°C)");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const [rankingList, setRankingList] = useState<RankedPerson[]>([]);
  const [rankingLoading, setRankingLoading] = useState(false);
  const [selectedDetailPerson, setSelectedDetailPerson] =
    useState<RankedPerson | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isPanicMode, setIsPanicMode] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [fetishes, setFetishes] = useState<string[]>([]);
  const [customFetish, setCustomFetish] = useState("");
  const [showCustomFetish, setShowCustomFetish] = useState(false);

  const fetchRanking = async () => {
    setRankingLoading(true);
    try {
      const res = await fetch("/api/ranking");
      const data = await res.json();
      if (res.ok && data.success) {
        setRankingList(data.ranking);
      }
    } catch (err) {
      console.error("Erro ao buscar ranking:", err);
    } finally {
      setRankingLoading(false);
    }
  };

  useEffect(() => {
    if (viewMode === "ranking") {
      fetchRanking();
    }
  }, [viewMode]);

  const handleSelectPerson = (person: Person) => {
    setSelectedPerson(person);
    setSubmitted(false);
    setMessage("");
    setRating(10);
    setSurprisedPart("");
    setPleasedPart("");
    setFirstTime("Sim");
    setAgain("Com certeza, já tô com saudades!");
    setRespondentName("");
    setMeetingLocation("");
    setExtraComments("");
    setRhythm("Normal (Com Carinho & Pegada)");
    setNoiseLevel("Gemidos Tímidos (Hum, ah...)");
    setClimax("Concluído com Sucesso!");
    setAftercare("Fez cafuné, hidratou & conversou");
    setNps(10);
    setDuration("Tempo Regulamentar (10 a 30 min)");
    setSizeRating(10);
    setImages([]);
    setFetishes([]);
    setCustomFetish("");
    setShowCustomFetish(false);
    setErrors({});
  };

  const compressImage = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.createElement("img") as HTMLImageElement;
        img.onload = () => {
          const MAX = 900;
          let { width, height } = img;
          if (width > MAX || height > MAX) {
            if (width > height) { height = Math.round(height * MAX / width); width = MAX; }
            else { width = Math.round(width * MAX / height); height = MAX; }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.65));
        };
        img.src = e.target!.result as string;
      };
      reader.readAsDataURL(file);
    });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const slots = 5 - images.length;
    const compressed = await Promise.all(files.slice(0, slots).map(compressImage));
    setImages((prev) => [...prev, ...compressed]);
    e.target.value = "";
  };

  const removeImage = (idx: number) =>
    setImages((prev) => prev.filter((_, i) => i !== idx));

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!surprisedPart.trim()) {
      newErrors.surprisedPart =
        "Conta pra gente! O que te deixou de queixo caído?";
    }
    if (!pleasedPart.trim()) {
      newErrors.pleasedPart =
        "Ei, essa parte é muito importante. Qual detalhe mais agradou?";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPerson) return;

    if (!validateForm()) {
      const firstErrorKey = Object.keys(errors)[0];
      const element = document.getElementById(firstErrorKey);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personId: selectedPerson.id,
          personName: selectedPerson.name,
          personNickname: selectedPerson.nickname,
          rating,
          surprisedPart,
          pleasedPart,
          firstTime,
          again,
          respondentName,
          meetingLocation,
          extraComments,
          rhythm,
          noiseLevel,
          climax,
          aftercare,
          nps,
          duration,
          sizeRating,
          foreplay,
          sweatLevel,
          fetishes: fetishes.join(", "),
          images,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#ec4899", "#f43f5e", "#d946ef", "#a855f7", "#ffffff"],
        });
        if (data.simulated) {
          setMessage(
            "Salvo com sucesso! A nota foi integrada ao ranking da galera.",
          );
        } else {
          setMessage(
            "Auditoria finalizada! Relatório enviado por e-mail e ranking atualizado! 🚀",
          );
        }
        fetchRanking();
      } else {
        setMessage(`Erro: ${data.error || "Erro desconhecido"}`);
      }
    } catch (err: any) {
      console.error(err);
      setMessage("Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  const getRatingFeedback = (val: number) => {
    if (val === 10) return "🔥 LENDÁRIO! Fez chover na cama!";
    if (val >= 8) return "😎 Altíssimo nível. Quero de novo amanhã!";
    if (val >= 6) return "😐 Justo. Fez o básico com dedicação.";
    if (val >= 4) return "🥴 Fraco. Faltou sintonia e um pouco de ginga.";
    return "💀 Trágico. Era melhor ter ido assistir um filme...";
  };

  const getNpsFeedback = (val: number) => {
    if (val <= 2)
      return "❌ Deus me livre, não indico nem pro meu pior inimigo...";
    if (val <= 4)
      return "⚠️ Só se o(a) amigo(a) estiver muito na seca e no desespero.";
    if (val <= 6)
      return "📝 Indico com uma lista de observações e avisos em anexo.";
    if (val <= 8)
      return "👍 Um serviço sólido. Vale a recomendação de boca em boca.";
    return "🔥 Recomendaria no grupo da família! Compartilhar é viver.";
  };

  const rhythmOptions = [
    {
      title: "🐢 Marcha Lenta",
      desc: "No ritmo da tranquilidade",
      val: "Marcha Lenta (Tranquilo)",
    },
    {
      title: "🏃 Equilibrado",
      desc: "Carinho misturado com pegada",
      val: "Normal (Com Carinho & Pegada)",
    },
    {
      title: "⚡ Turbo Compressor",
      desc: "Estilo britadeira industrial",
      val: "Turbo Compressor (Britadeira)",
    },
    {
      title: "💨 Ligeirinho",
      desc: "Velozes e furiosos / Vapt-vupt",
      val: "Velozes & Furiosos (Vapt-vupt)",
    },
  ];

  const noiseOptions = [
    {
      title: "🥷 Modo Ninja",
      desc: "Silêncio absoluto / Só respiração",
      val: "Ninja Silencioso",
    },
    {
      title: "🤫 Tímido",
      desc: "Gemidos baixinhos e discretos",
      val: "Gemidos Tímidos (Hum, ah...)",
    },
    {
      title: "🎵 Na Medida Certa",
      desc: "Gemidos gostosos, volume perfeito",
      val: "Na Medida Certa (Gemidos Perfeitos)",
    },
    {
      title: "🗣️ Escandaloso",
      desc: "Vizinhos acharam que era briga",
      val: "Acordou os Vizinhos",
    },
    {
      title: "🚨 Alerta Geral",
      desc: "Chamaram a polícia ou o síndico",
      val: "Chamaram o Síndico / Polícia",
    },
  ];

  const climaxOptions = [
    {
      title: "🎉 Sucesso Geral",
      desc: "Concluído e satisfeito(s)",
      val: "Concluído com Sucesso!",
    },
    {
      title: "⏳ Quase Lá...",
      desc: "Parcialmente finalizado",
      val: "Parcial (Quase lá...)",
    },
    {
      title: "😴 Bateu o Sono",
      desc: "Dormiu no meio da foda",
      val: "Dormiu no meio da foda",
    },
    {
      title: "🌀 Explosão",
      desc: "Gozou tremendo feito gelatina",
      val: "Convulsão / Gozou tremendo",
    },
  ];

  const aftercareOptions = [
    {
      title: "🧸 Cafuné & Papo",
      desc: "Carinho, água e conversinha boa",
      val: "Fez cafuné, hidratou & conversou",
    },
    {
      title: "💤 Capotou",
      desc: "Limpou a bagunça e dormiu roncando",
      val: "Limpou a bagunça e roncou",
    },
    {
      title: "🚗 Tchau e Benção",
      desc: "Pediu o Uber antes de secar o suor",
      val: "Pediu Uber imediatamente",
    },
    {
      title: "🏃‍♂️ Fuga do Século",
      desc: "Se vestiu correndo e sumiu",
      val: "Foi embora correndo",
    },
  ];

  const durationOptions = [
    {
      title: "⚡ Express",
      desc: "Vapt-vupt / <10 min",
      val: "Express (Vapt-vupt / <10 min)",
    },
    {
      title: "⏱️ Regulamentar",
      desc: "10 a 30 min",
      val: "Tempo Regulamentar (10 a 30 min)",
    },
    {
      title: "⚽ Prorrogação",
      desc: "30 a 60 min",
      val: "Com Prorrogação (30 a 60 min)",
    },
    {
      title: "🏆 Maratona",
      desc: "Mais de 1h",
      val: "Maratona Olímpica (>1h)",
    },
  ];

  const foreplayOptions = [
    {
      title: "💄 Profissional",
      desc: "Beijos, massagem, toques e sem pressa",
      val: "Completa e profissional (Beijos, toques...)",
    },
    {
      title: "⚡ Express",
      desc: "Só pra lubrificar e aquecer os motores",
      val: "Ligeira (Só pra aquecer)",
    },
    {
      title: "Inexistente",
      desc: "Sem preliminares, direto ao ponto",
      val: "Inexistente (Sem enrolação)",
    },
  ];

  const sweatOptions = [
    {
      title: "❄️ Climatizado",
      desc: "Frio e seco, ar no talo (18°C)",
      val: "Seco & Climatizado (Ar no 18°C)",
    },
    {
      title: "🧖 Sauna Molhada",
      desc: "Calor e deslizamento estilo sabonete",
      val: "Sauna Molhada (Escorregadio)",
    },
    {
      title: "🌊 Parque Aquático",
      desc: "Suor de crossfit, alagamento total",
      val: "Parque Aquático (Suor Extremo)",
    },
  ];



  if (isPanicMode) {
    return <PanicModeExcel onClose={() => setIsPanicMode(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-zinc-950 bg-grid-pattern text-zinc-100 flex flex-col items-center justify-between overflow-x-hidden">
      {/* Elementos visuais de background em neon */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-rose-500/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-fuchsia-500/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

      {/* Header do Site */}
      <header className="w-full max-w-3xl px-4 pt-10 pb-4 text-center z-10">
        <div className="inline-flex items-center justify-center space-x-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-bold uppercase tracking-wider mb-4 animate-bounce">
          <Zap className="size-3.5 fill-rose-500" />
          <span>Controle de Qualidade Oficial</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight select-none">
          Pesquisa de Satisfação de <br />
          <span className="text-gradient-sexy">Cigano & Cia</span>
        </h1>
        <p className="mt-3 text-zinc-400 text-sm sm:text-base max-w-md mx-auto">
          Teve um encontro com um de nossos membros? Deixe sua avaliação sincera
          e ajude a auditoria!
        </p>

        {/* Alternador de Visualização Premium (Shadcn Customizado - Sem Branco Puro) */}
        <div className="flex justify-center mt-8">
          <div className="flex bg-zinc-900/90 border border-zinc-800/80 p-1 rounded-xl space-x-1 backdrop-blur-md shadow-2xl">
            <Button
              variant="ghost"
              onClick={() => {
                setViewMode("survey");
                setSelectedPerson(null);
              }}
              className={`text-xs font-bold transition-all px-4 py-2 h-9 rounded-lg ${
                viewMode === "survey"
                  ? "bg-gradient-sexy text-white shadow-lg shadow-rose-500/25 border-none"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              }`}
            >
              <ClipboardList className="size-3.5 mr-1.5" />
              Responder Pesquisa
            </Button>
            <Button
              variant="ghost"
              onClick={() => setViewMode("ranking")}
              className={`text-xs font-bold transition-all px-4 py-2 h-9 rounded-lg ${
                viewMode === "ranking"
                  ? "bg-gradient-sexy text-white shadow-lg shadow-rose-500/25 border-none"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              }`}
            >
              <Trophy className="size-3.5 mr-1.5" />
              Ranking de Fodas
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-3xl px-4 pb-20 z-10 flex-1 flex flex-col justify-center">
        {viewMode === "survey" ? (
          /* MODO PESQUISA */
          !selectedPerson ? (
            /* PASSO 1: Escolher a pessoa (Mobile responsive grid) */
            <div className="w-full text-center mt-4 animate-scale-in">
              <h2 className="text-xl sm:text-2xl font-bold mb-6 text-zinc-200">
                Selecione o(a) parceiro(a):
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
                {people.map((person) => (
                  <button
                    key={person.id}
                    onClick={() => handleSelectPerson(person)}
                    className="group relative flex flex-col items-center p-5 bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-900 hover:border-rose-500/40 rounded-2xl transition-all active:scale-95 duration-200 shadow-lg"
                  >
                    <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-zinc-800 group-hover:border-rose-500/50 transition-colors mb-3">
                      {person.image ? (
                        <div className="w-full h-full relative bg-zinc-900">
                          <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-3xl font-black bg-zinc-900">
                            {person.name.charAt(0)}
                          </div>
                          <Image
                            src={person.image}
                            alt={person.name}
                            fill
                            sizes="(max-width: 640px) 80px, 112px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300 z-10"
                            onError={(e) => {
                              const target = e.target as HTMLElement;
                              target.style.display = "none";
                            }}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-3xl font-black">
                          {person.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <span className="text-base sm:text-lg font-black text-zinc-100 group-hover:text-rose-400 transition-colors line-clamp-1">
                      {person.name}
                    </span>

                    {person.nickname && (
                      <span className="text-[11px] sm:text-xs text-zinc-500 mt-0.5 italic line-clamp-1">
                        &ldquo;{person.nickname}&rdquo;
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <PickupExcuseGenerator />
            </div>
          ) : (
            /* PASSO 2: Responder a Enquete (Aumentado, Inovador e Animado) */
            <Card className="w-full mt-2 bg-zinc-900/40 border-zinc-800/80 rounded-3xl p-5 sm:p-8 backdrop-blur-lg max-w-xl mx-auto ring-0 shadow-2xl animate-fade-in-up">
              {/* Cabeçalho do Encontro */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-6">
                <div className="flex items-center space-x-3.5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-rose-500/30 bg-zinc-900">
                    <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-xl font-bold bg-zinc-900">
                      {selectedPerson.name.charAt(0)}
                    </div>
                    {selectedPerson.image && (
                      <Image
                        src={selectedPerson.image}
                        alt={selectedPerson.name}
                        fill
                        sizes="56px"
                        className="object-cover z-10"
                        onError={(e) => {
                          const target = e.target as HTMLElement;
                          target.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-black flex items-center gap-1">
                      <Heart className="size-3 fill-rose-500 text-rose-500" />{" "}
                      Parceiro Avaliado
                    </p>
                    <h3 className="text-lg font-black text-rose-500 leading-tight">
                      {selectedPerson.name}
                    </h3>
                    {selectedPerson.nickname && (
                      <p className="text-xs text-zinc-400 italic mt-0.5">
                        &ldquo;{selectedPerson.nickname}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedPerson(null)}
                  className="text-xs text-zinc-400 hover:text-rose-400 bg-zinc-800/30 border-zinc-850 hover:bg-zinc-800/60"
                >
                  <ArrowLeft className="size-3 mr-1" />
                  Mudar
                </Button>
              </div>

              {submitted ? (
                /* Sucesso */
                <div className="text-center py-10 animate-scale-in">
                  <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="size-8 text-rose-500 fill-rose-500/40 animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-black text-zinc-100 mb-2">
                    Relatório Submetido!
                  </h3>
                  <p className="text-sm text-zinc-400 mb-8 max-w-sm mx-auto leading-relaxed">
                    {message}
                  </p>
                  <div className="flex flex-col space-y-2.5">
                    <Button
                      onClick={() => setViewMode("ranking")}
                      className="w-full bg-gradient-sexy hover:opacity-95 text-white font-bold h-12 rounded-xl text-sm shadow-lg shadow-rose-500/25"
                    >
                      <Trophy className="size-4 mr-2" />
                      Visualizar Ranking Geral
                    </Button>
                    <Button
                      onClick={() => setSelectedPerson(null)}
                      variant="outline"
                      className="w-full h-12 text-sm rounded-xl border-zinc-800 hover:bg-zinc-800/50"
                    >
                      Avaliar Outra Pessoa
                    </Button>
                  </div>
                </div>
              ) : (
                /* Formulário de Auditoria Completo */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nota Slider com Feedback Animado */}
                  <div className="space-y-3 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                        <Star className="size-4 text-rose-500 fill-rose-500/20" />{" "}
                        Nota Geral da Foda:
                      </label>
                      <span className="text-white font-black text-xl px-3 py-1 bg-gradient-sexy rounded-xl shadow-lg shadow-rose-500/20">
                        {rating}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 hover:accent-rose-400 transition-colors"
                    />
                    <div className="flex justify-between text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                      <span>1 (Trágico)</span>
                      <span>5 (Razoável)</span>
                      <span>10 (Lendário)</span>
                    </div>
                    <div className="text-xs bg-rose-500/5 border border-rose-500/10 p-2 rounded-xl text-rose-400 font-bold text-center mt-1 animate-pulse">
                      {getRatingFeedback(rating)}
                    </div>
                  </div>

                  {/* Primeira vez */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <Smile className="size-4 text-rose-500" /> Foi a primeira
                      vez com ele(a)?
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {["Sim", "Não, freguês(a) veterano(a)"].map((opt) => (
                        <Button
                          key={opt}
                          type="button"
                          variant={firstTime === opt ? "default" : "outline"}
                          onClick={() => setFirstTime(opt)}
                          className={`py-3.5 h-auto rounded-xl text-xs font-bold transition-all text-center ${
                            firstTime === opt
                              ? "bg-gradient-sexy text-white border-none shadow-md shadow-rose-500/15"
                              : "border-zinc-800 text-zinc-400 bg-zinc-950/20 hover:text-zinc-200"
                          }`}
                        >
                          {opt}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Ritmo & Pegada (Cards Inovadores) */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <Activity className="size-4 text-rose-500" /> Ritmo &
                      Pegada:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {rhythmOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setRhythm(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            rhythm === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {rhythm === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Nível de Gemidos */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <Volume2 className="size-4 text-rose-500" /> Auditoria
                      Acústica (Barulho / Gemidos):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {noiseOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setNoiseLevel(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            noiseLevel === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {noiseLevel === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* O Clímax */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <Zap className="size-4 text-rose-500" /> O Clímax
                      (Finalização):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {climaxOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setClimax(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            climax === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {climax === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Gentileza pós-coito (Aftercare) */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <ShieldCheck className="size-4 text-rose-500" /> Gentileza
                      Pós-Coito (Aftercare):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {aftercareOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAftercare(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            aftercare === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {aftercare === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Duração Estimada do Ato */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 select-none">
                      <Timer className="size-4 text-rose-500" /> Duração
                      Estimada do Ato:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {durationOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setDuration(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            duration === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {duration === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tamanho da Peça / Raba (Pergunta dinâmica e divertida baseada em hasPecca) */}
                  <div className="space-y-3 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 select-none">
                        <Crown className="size-4 text-rose-500 fill-rose-500/20" />{" "}
                        {selectedPerson.hasPecca
                          ? "O tamanho da peça te agradou?"
                          : "O tamanho da raba te agradou?"}
                      </label>
                      <span className="text-white font-black text-lg px-2.5 py-0.5 bg-rose-500/20 border border-rose-500/30 rounded-lg">
                        {sizeRating}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={sizeRating}
                      onChange={(e) => setSizeRating(Number(e.target.value))}
                      className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 hover:accent-rose-400 transition-colors"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-500 font-bold tracking-wider uppercase select-none">
                      <span>
                        1 ({selectedPerson.hasPecca ? "Micro" : "Tábua"})
                      </span>
                      <span>5 (Razoável)</span>
                      <span>10 (Lendário / Eclipse)</span>
                    </div>
                    <div className="text-xs bg-rose-500/5 border border-rose-500/10 p-2 rounded-xl text-rose-400 font-bold text-center mt-1 animate-pulse">
                      {selectedPerson.hasPecca
                        ? (() => {
                            if (sizeRating === 10)
                              return "🔥 Mutante / Demolição / Perfeito!";
                            if (sizeRating >= 8)
                              return "👀 Respeitável / De presença!";
                            if (sizeRating >= 5)
                              return "👍 Humilde, mas honesto e trabalhador.";
                            if (sizeRating >= 3)
                              return "🤏 Faltou um pouco de fermento.";
                            return "💀 Sumiu no mato / Fone de ouvido P2...";
                          })()
                        : (() => {
                            if (sizeRating === 10)
                              return "🍑 Uma verdadeira obra de arte / Perfeito!";
                            if (sizeRating >= 8)
                              return "🔥 Gigante, parece um eclipse!";
                            if (sizeRating >= 5)
                              return "👍 Bonita, redondinha e simpática.";
                            if (sizeRating >= 3)
                              return "😐 Discreta, porém honesta.";
                            return "💀 Tábua de passar roupa...";
                          })()}
                    </div>
                  </div>

                  {/* Preliminares */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <HeartHandshake className="size-4 text-rose-500" /> Preliminares (Warm-up):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {foreplayOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setForeplay(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            foreplay === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {foreplay === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Nível de Suor */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <Droplets className="size-4 text-rose-500" /> Climatização & Suor:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {sweatOptions.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setSweatLevel(opt.val)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                            sweatLevel === opt.val
                              ? "bg-rose-500/10 border-rose-500 text-rose-400 ring-1 ring-rose-500/20"
                              : "bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                          }`}
                        >
                          <p className="font-extrabold text-xs flex items-center justify-between">
                            {opt.title}
                            {sweatLevel === opt.val && (
                              <Check className="size-3 text-rose-400" />
                            )}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>



                  {/* Fetiches Realizados */}
                  <div className="space-y-2.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 flex-wrap">
                      <Cookie className="size-4 text-rose-500" /> Fetiches Realizados:
                      <span className="text-[10px] text-zinc-600 font-normal">(opcional)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {fetishOptions.map((opt) => {
                        const selected = fetishes.includes(opt.label);
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setFetishes((prev) =>
                                selected
                                  ? prev.filter((f) => f !== opt.label)
                                  : [...prev, opt.label]
                              )
                            }
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all duration-200 ${
                              selected
                                ? "bg-rose-500/15 border-rose-500 text-rose-400"
                                : "bg-zinc-950/40 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                            }`}
                          >
                            <span>{opt.icon}</span>
                            <span>{opt.label}</span>
                            {selected && <Check className="size-3" />}
                          </button>
                        );
                      })}
                      {/* Chip "Outro" */}
                      <button
                        type="button"
                        onClick={() => setShowCustomFetish((v) => !v)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all duration-200 ${
                          showCustomFetish
                            ? "bg-rose-500/15 border-rose-500 text-rose-400"
                            : "bg-zinc-950/40 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                        }`}
                      >
                        <span>✏️</span>
                        <span>Outro</span>
                      </button>
                    </div>

                    {showCustomFetish && (
                      <div className="flex gap-2 mt-1">
                        <input
                          type="text"
                          value={customFetish}
                          onChange={(e) => setCustomFetish(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              const val = customFetish.trim();
                              if (val && !fetishes.includes(val)) {
                                setFetishes((prev) => [...prev, val]);
                              }
                              setCustomFetish("");
                            }
                          }}
                          placeholder="Digite e pressione Enter..."
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-rose-500/60"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const val = customFetish.trim();
                            if (val && !fetishes.includes(val)) {
                              setFetishes((prev) => [...prev, val]);
                            }
                            setCustomFetish("");
                          }}
                          className="px-3 py-1.5 bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs font-bold rounded-xl hover:bg-rose-500/25 transition-colors"
                        >
                          Adicionar
                        </button>
                      </div>
                    )}

                    {/* Fetiches customizados adicionados */}
                    {fetishes.filter((f) => !fetishOptions.some((o) => o.label === f)).length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {fetishes
                          .filter((f) => !fetishOptions.some((o) => o.label === f))
                          .map((f) => (
                            <span
                              key={f}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border bg-rose-500/15 border-rose-500 text-rose-400 text-xs font-bold"
                            >
                              ✏️ {f}
                              <button
                                type="button"
                                onClick={() =>
                                  setFetishes((prev) => prev.filter((x) => x !== f))
                                }
                                className="hover:text-white transition-colors"
                              >
                                <X className="size-3" />
                              </button>
                            </span>
                          ))}
                      </div>
                    )}

                    {fetishes.length > 0 && (
                      <p className="text-[10px] text-rose-500/70 font-bold">
                        {fetishes.length} fetiche{fetishes.length > 1 ? "s" : ""} selecionado{fetishes.length > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>

                  {/* O que surpreendeu (OBRIGATÓRIO) */}
                  <div className="space-y-1.5" id="surprisedPart">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <HelpCircle className="size-4 text-rose-500" /> O que
                        mais te surpreendeu?
                      </span>
                      <span className="text-[10px] text-rose-455 font-bold bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded-full select-none">
                        Aparece no Mural do Ranking
                      </span>
                      <span className="text-rose-500 font-extrabold">*</span>
                    </label>
                    <Textarea
                      value={surprisedPart}
                      onChange={(e) => setSurprisedPart(e.target.value)}
                      placeholder="Ex: Habilidade manual, ritmo constante, flexibilidade circense..."
                      className={`w-full bg-zinc-950 border rounded-xl px-3.5 py-3 text-base sm:text-sm text-zinc-100 placeholder-zinc-700 transition-all ${
                        errors.surprisedPart
                          ? "border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/25"
                          : "border-zinc-800 focus-visible:border-zinc-750"
                      }`}
                    />
                    {errors.surprisedPart && (
                      <p className="text-[11px] text-rose-500 font-bold">
                        {errors.surprisedPart}
                      </p>
                    )}
                  </div>

                  {/* O que agradou (OBRIGATÓRIO) */}
                  <div className="space-y-1.5" id="pleasedPart">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <Heart className="size-4 text-rose-500" /> O que mais te
                        agradou?
                      </span>
                      <span className="text-[10px] text-rose-455 font-bold bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded-full select-none">
                        Aparece no Mural do Ranking
                      </span>
                      <span className="text-rose-500 font-extrabold">*</span>
                    </label>
                    <Textarea
                      value={pleasedPart}
                      onChange={(e) => setPleasedPart(e.target.value)}
                      placeholder="Ex: A pegada nas costas, beijos molhados, cafuné..."
                      className={`w-full bg-zinc-950 border rounded-xl px-3.5 py-3 text-base sm:text-sm text-zinc-100 placeholder-zinc-700 transition-all ${
                        errors.pleasedPart
                          ? "border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/25"
                          : "border-zinc-800 focus-visible:border-zinc-750"
                      }`}
                    />
                    {errors.pleasedPart && (
                      <p className="text-[11px] text-rose-500 font-bold">
                        {errors.pleasedPart}
                      </p>
                    )}
                  </div>

                  {/* Faria de novo (Shadcn Select) */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
                      <RefreshCw className="size-4 text-rose-500" /> Faria de
                      novo?
                    </label>
                    <Select
                      value={again}
                      onValueChange={(val) => {
                        if (val) setAgain(val);
                      }}
                    >
                      <SelectTrigger className="w-full bg-zinc-950 border-zinc-800 text-zinc-300 text-base md:text-sm h-11 px-3.5 justify-between flex rounded-xl">
                        <SelectValue placeholder="Faria de novo?" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl">
                        <SelectItem value="Com certeza, já tô com saudades!">
                          Com certeza! 😍
                        </SelectItem>
                        <SelectItem value="Sim, mas com algumas melhorias.">
                          Sim, melhorando uns pontos. 😉
                        </SelectItem>
                        <SelectItem value="Talvez num dia de carência extrema.">
                          Só na carência braba. 🤷
                        </SelectItem>
                        <SelectItem value="Nunca mais, prefiro virar monge.">
                          Nunca mais! ⛪
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* NPS - Indicação */}
                  <div className="space-y-3 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-zinc-300 flex items-center gap-1.5 select-none">
                        <Share2 className="size-4 text-rose-500" /> O quanto
                        você indicaria o serviço para um amigo(a)?
                      </label>
                      <span className="text-white font-black text-lg px-2.5 py-0.5 bg-rose-500/20 border border-rose-500/30 rounded-lg">
                        {nps}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="1"
                      value={nps}
                      onChange={(e) => setNps(Number(e.target.value))}
                      className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 hover:accent-rose-400 transition-colors"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-500 font-bold tracking-wider uppercase select-none">
                      <span>0 (De jeito nenhum)</span>
                      <span>5 (Talvez)</span>
                      <span>10 (Com certeza!)</span>
                    </div>
                    <div className="text-xs bg-rose-500/5 border border-rose-500/10 p-2 rounded-xl text-rose-400 font-bold text-center mt-1 animate-pulse">
                      {getNpsFeedback(nps)}
                    </div>
                  </div>

                  {/* Seção Opcional */}
                  <div className="pt-5 border-t border-zinc-800/80 space-y-4">
                    <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-1">
                      <User className="size-3" /> Identificação Opcional
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                          <User className="size-3 text-rose-400" /> Seu Nome
                        </label>
                        <Input
                          type="text"
                          value={respondentName}
                          onChange={(e) => setRespondentName(e.target.value)}
                          placeholder="Deixe em branco para Anônimo"
                          className="w-full bg-zinc-950 border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-zinc-100 placeholder-zinc-700 h-11"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                          <MapPin className="size-3 text-rose-400" /> Onde se
                          encontraram?
                        </label>
                        <Input
                          type="text"
                          value={meetingLocation}
                          onChange={(e) => setMeetingLocation(e.target.value)}
                          placeholder="Ex: Motel, Carro, Cama..."
                          className="w-full bg-zinc-950 border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-zinc-100 placeholder-zinc-700 h-11"
                        />
                      </div>
                    </div>

                    {/* Relatos da Foda - Upload de Imagens */}
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1.5">
                        <Camera className="size-3 text-rose-400" /> Relatos da Foda
                        <span className="text-zinc-600 font-normal">· máx. 5 fotos</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {images.map((img, idx) => (
                          <div
                            key={idx}
                            className="relative w-16 h-16 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 group"
                          >
                            <img
                              src={img}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            >
                              <X className="size-4 text-white" />
                            </button>
                          </div>
                        ))}
                        {images.length < 5 && (
                          <label className="w-16 h-16 rounded-xl border border-dashed border-zinc-700 hover:border-rose-500/50 bg-zinc-950/40 hover:bg-zinc-900/60 flex flex-col items-center justify-center cursor-pointer transition-all text-zinc-600 hover:text-zinc-400">
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={handleImageUpload}
                            />
                            <Camera className="size-7 mb-0.5" />
                            <span className="text-[9px] font-bold">
                              {images.length}/5
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                        <MessageSquare className="size-3 text-rose-400" />{" "}
                        Mensagem final / Conselho
                      </label>
                      <Textarea
                        rows={2}
                        value={extraComments}
                        onChange={(e) => setExtraComments(e.target.value)}
                        placeholder="Mande aquele conselho amigo ou confissão de madrugada..."
                        className="w-full bg-zinc-950 border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-zinc-100 placeholder-zinc-700 resize-none min-h-16"
                      />
                    </div>
                  </div>

                  {message && !submitted && (
                    <div className="p-3.5 rounded-xl text-xs font-bold bg-rose-500/10 border border-rose-500/20 text-rose-400 text-center animate-pulse">
                      {message}
                    </div>
                  )}

                  {/* Ações do Formulário */}
                  <div className="flex flex-col space-y-2.5 pt-3">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-sexy disabled:opacity-50 text-white font-black h-12 rounded-xl text-sm transition-all active:scale-98 cursor-pointer hover:opacity-95 shadow-lg shadow-rose-500/25 flex items-center justify-center space-x-1.5"
                    >
                      <Send className="size-4" />
                      <span>Submeter Avaliação Oficial</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedPerson(null)}
                      className="w-full border-zinc-800 text-zinc-400 font-bold h-11 rounded-xl transition-all active:scale-98 text-xs bg-zinc-800/10 hover:bg-zinc-800/40"
                    >
                      Voltar para a Lista
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          )
        ) : (
          /* MODO RANKING (Tabela de Líderes com Shadcn Card e Vetores) */
          <Card className="w-full max-w-md mx-auto bg-zinc-900/40 border-zinc-800/80 rounded-3xl p-5 sm:p-6 backdrop-blur-lg ring-0 shadow-2xl animate-fade-in-up">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-6">
              <h2 className="text-base sm:text-lg font-black text-zinc-100 flex items-center gap-1.5 select-none">
                <Trophy className="size-5 text-rose-500 fill-rose-500/20" />{" "}
                Tabela de Desempenho
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={fetchRanking}
                disabled={rankingLoading}
                className="text-xs text-rose-400 font-bold hover:text-rose-300 disabled:opacity-50 cursor-pointer h-8"
              >
                <RefreshCw
                  className={`size-3.5 mr-1 ${rankingLoading ? "animate-spin" : ""}`}
                />
                Atualizar
              </Button>
            </div>

            <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-2xl mb-4 text-[11px] text-rose-455 font-bold flex items-start gap-2 shadow-inner select-none">
              <span className="text-sm leading-none">💡</span>
              <span>
                Dica: Clique em qualquer pessoa da lista para abrir o mural de
                depoimentos reais, conquistas e estatísticas detalhadas!
              </span>
            </div>

            {rankingLoading && rankingList.length === 0 ? (
              <div className="text-center py-14">
                <div className="animate-spin inline-block w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full mb-3"></div>
                <p className="text-xs text-zinc-500">
                  Computando testemunhos e calculando médias...
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {rankingList.map((rank, index) => {
                  const isFirst = index === 0;
                  const isSecond = index === 1;
                  const isThird = index === 2;

                  let badgeBg = "bg-zinc-950/60 border-zinc-850 text-zinc-500";
                  let borderHighlight = "border-zinc-900/60 bg-zinc-900/10";
                  let positionIcon = (
                    <span className="font-black">{index + 1}</span>
                  );

                  if (isFirst) {
                    positionIcon = (
                      <Crown className="size-4 text-amber-400 fill-amber-400/25 animate-bounce" />
                    );
                    badgeBg =
                      "bg-amber-500/10 border-amber-500/30 text-amber-400";
                    borderHighlight =
                      "border-amber-500/25 shadow-lg shadow-amber-500/5 bg-gradient-to-r from-zinc-900/80 to-amber-950/20";
                  } else if (isSecond) {
                    positionIcon = (
                      <Trophy className="size-4 text-slate-300 fill-slate-300/25" />
                    );
                    badgeBg =
                      "bg-slate-400/10 border-slate-400/30 text-slate-300";
                    borderHighlight = "border-slate-400/20";
                  } else if (isThird) {
                    positionIcon = (
                      <Trophy className="size-4 text-rose-400 fill-rose-400/25" />
                    );
                    badgeBg = "bg-rose-500/10 border-rose-500/30 text-rose-400";
                    borderHighlight = "border-rose-500/20";
                  }

                  return (
                    <div
                      key={rank.id}
                      onClick={() => setSelectedDetailPerson(rank)}
                      className={`relative flex items-center justify-between p-3.5 rounded-2xl border ${borderHighlight} transition-all duration-300 hover:translate-x-1 cursor-pointer hover:border-rose-500/40 hover:bg-rose-500/5 active:scale-98`}
                    >
                      <div className="flex items-center space-x-3.5">
                        {/* Posição Medalha */}
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-xl text-xs font-black border ${badgeBg}`}
                        >
                          {positionIcon}
                        </div>

                        {/* Avatar */}
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-zinc-800 bg-zinc-900">
                          <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-sm font-black bg-zinc-900">
                            {rank.name.charAt(0)}
                          </div>
                          {rank.image && (
                            <Image
                              src={rank.image}
                              alt={rank.name}
                              fill
                              sizes="48px"
                              className="object-cover z-10"
                              onError={(e) => {
                                const target = e.target as HTMLElement;
                                target.style.display = "none";
                              }}
                            />
                          )}
                        </div>

                        {/* Informações */}
                        <div className="min-w-0">
                          <div className="flex items-baseline space-x-1.5">
                            <h4 className="font-black text-sm text-zinc-100 truncate leading-none">
                              {rank.name}
                            </h4>
                            {rank.nickname && (
                              <span className="text-[10px] text-zinc-500 italic truncate max-w-[80px] sm:max-w-none">
                                &ldquo;{rank.nickname}&rdquo;
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-rose-400 font-extrabold leading-tight mt-1 uppercase tracking-wider">
                            {rank.rankTitle}
                          </p>
                          <div className="flex flex-wrap items-center gap-1 mt-1.5">
                            {rank.superpower && (
                              <span className="inline-block text-[9px] bg-zinc-950/60 border border-zinc-800 text-zinc-400 font-bold px-2.5 py-0.5 rounded-full select-none">
                                {rank.superpower}
                              </span>
                            )}
                            {rank.averageDuration !== undefined &&
                              rank.averageDuration !== null && (
                                <span className="inline-block text-[9px] bg-zinc-950/60 border border-zinc-800 text-rose-400 font-bold px-2.5 py-0.5 rounded-full select-none">
                                  ⏱️ {rank.averageDuration} min
                                </span>
                              )}
                            {getBadges(rank.votes).length > 0 && (
                              <div className="flex gap-0.5 select-none items-center bg-zinc-950/60 border border-zinc-800 px-1.5 py-0.5 rounded-full">
                                {getBadges(rank.votes).map((b, bIdx) => (
                                  <span
                                    key={bIdx}
                                    title={b.label}
                                    className="text-[10px]"
                                  >
                                    {b.icon}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Pontuação */}
                      <div className="text-right pl-3">
                        <div className="text-base font-black text-rose-500 flex items-center justify-end space-x-0.5">
                          <Star className="size-3.5 fill-rose-500 text-rose-500" />
                          <span>{rank.average}</span>
                        </div>
                        <span className="text-[9px] text-zinc-500 font-bold tracking-wide">
                          {rank.totalVotes}{" "}
                          {rank.totalVotes === 1 ? "voto" : "votos"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 text-center text-[10px] text-zinc-500 leading-normal">
              * Nota computada a partir de auditoria direta por parceiros. Os
              dados incluem avaliações iniciais semeadas para fins de
              entretenimento.
            </div>

            <Button
              onClick={() => setViewMode("survey")}
              variant="outline"
              className="w-full mt-6 bg-rose-500/10 border-rose-500/20 hover:bg-rose-500/20 text-rose-400 font-extrabold h-11 text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <ClipboardList className="size-4" />
              <span>Avaliar Mais Alguém</span>
            </Button>
          </Card>
        )}
      </main>

      {selectedDetailPerson && (
        <PersonDetails
          person={selectedDetailPerson}
          onClose={() => setSelectedDetailPerson(null)}
          onShowCertificate={() => setShowCertificate(true)}
        />
      )}

      {showCertificate && selectedDetailPerson && (
        <GoldCertificate
          person={selectedDetailPerson}
          onClose={() => setShowCertificate(false)}
        />
      )}

      {/* Botão de Pânico Flutuante */}
      <button
        onClick={() => {
          setIsPanicMode(true);
        }}
        className="fixed bottom-4 right-4 z-40 bg-rose-650 hover:bg-rose-700 text-white font-extrabold px-3 py-2.5 rounded-full text-xs shadow-lg shadow-rose-600/30 flex items-center space-x-1.5 transition-all duration-200 active:scale-90 select-none group border border-rose-500 cursor-pointer"
        title="O síndico chegou! Esconder página imediatamente"
      >
        <span className="animate-ping absolute inline-flex h-3.5 w-3.5 rounded-full bg-white opacity-75 group-hover:hidden" />
        <span>🚨 O SÍNDICO CHEGOU!</span>
      </button>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-900 bg-black/60 py-5 text-center text-[10px] sm:text-xs text-zinc-600 z-10 px-4 mt-8">
        <p>
          &copy; {new Date().getFullYear()} Cigano & Cia. Todos os direitos
          reservados.
        </p>
        <p className="mt-0.5 text-zinc-700">
          Desenvolvido com fins estritamente humorísticos.
        </p>
      </footer>
    </div>
  );
}
