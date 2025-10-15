import { useState, useEffect } from 'react';
import { CheckCircle, Shield, FileText, ArrowRight, AlertTriangle, X, Clock } from 'lucide-react';

interface CTASectionProps {
  totalBenefits: number;
}

export function CTASection({ totalBenefits }: CTASectionProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleShowCTA = () => {
    setShowPopup(true);
  };

  const handleAcceptWarning = () => {
    setShowPopup(false);
    setShowCTA(true);
  };

  if (!showCTA) {
    return (
      <>
        <div className="text-center py-12">
          <button
            onClick={handleShowCTA}
            className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-2xl font-bold px-16 py-6 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            <FileText className="w-7 h-7" />
            Quer o mapa completo do tesouro?
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>

        {showPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 px-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl relative">
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
                  <AlertTriangle className="w-10 h-10 text-red-600" />
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                  O governo não quer que você saiba todos os seus direitos
                </h3>

                <p className="text-xl text-gray-700 leading-relaxed">
                  Aproveite antes que bloqueiem nosso sistema. Esta informação pode não estar disponível por muito tempo.
                </p>

                <div className="pt-6">
                  <button
                    onClick={handleAcceptWarning}
                    className="bg-gradient-to-r from-red-600 to-orange-600 text-white text-xl font-bold px-12 py-5 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    ENTENDI, QUERO VER AGORA!
                  </button>
                </div>

                <p className="text-sm text-gray-500">
                  Não perca esta oportunidade única
                </p>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 flex items-center justify-center gap-4">
        <Clock className="w-8 h-8 text-red-600" />
        <div className="text-center">
          <p className="text-sm font-medium text-red-900 mb-1">
            OFERTA EXPIRA EM:
          </p>
          <p className="text-3xl font-bold text-red-600">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </p>
        </div>
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-gray-900">
          Quer o mapa completo do tesouro?
        </h2>
        <p className="text-xl text-gray-600">
          Gere agora o seu Relatório Detalhado "Detetive de Benefícios Sociais"
        </p>
      </div>

      <div className="space-y-4">
        {[
          `O nome de cada um dos ${totalBenefits} benefícios encontrados`,
          'O passo a passo exato de como se inscrever em cada um',
          'A lista de documentos que você vai precisar',
          'Links e endereços úteis para você não perder tempo',
        ].map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
            <p className="text-lg text-gray-700">{item}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 space-y-6">
        <div className="text-center space-y-4">
          <p className="text-2xl font-bold text-gray-900">
            Você pode ganhar até R$ 25.000/ano
          </p>
          <p className="text-xl text-gray-700">
            gastando apenas
          </p>
        </div>

        <div className="flex items-center justify-center gap-8 flex-wrap">
          <div className="bg-white rounded-2xl p-8 shadow-lg flex-1 min-w-[200px] max-w-[300px] border-4 border-emerald-500 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-bold">
              RECOMENDADO
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">12x de</p>
              <p className="text-5xl font-bold text-emerald-600">R$ 9,96</p>
              <p className="text-sm text-gray-500">Total: R$ 119,52</p>
            </div>
          </div>

          <div className="text-2xl font-bold text-gray-400">OU</div>

          <div className="bg-white rounded-2xl p-8 shadow-lg flex-1 min-w-[200px] max-w-[300px]">
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">à vista</p>
              <p className="text-4xl font-bold text-gray-900">R$ 97,00</p>
              <p className="text-sm text-emerald-600 font-semibold">Economize R$ 22,52</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Invista R$ 9,96/mês e acesse até R$ 2.083/mês em benefícios
          </p>
          <p className="text-lg font-bold text-emerald-600 mt-2">
            Retorno de mais de 20.000%!
          </p>
        </div>
      </div>

      <div className="pt-4 space-y-6">
        <button className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white text-xl font-bold py-6 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
          <FileText className="w-6 h-6" />
          SIM! QUERO ACESSAR O RELATÓRIO COMPLETO!
          <ArrowRight className="w-6 h-6" />
        </button>

        <div className="flex items-center justify-center gap-8 text-sm text-gray-500 pt-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            <span>Pagamento seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span>Acesso imediato</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-500" />
            <span>Oferta por tempo limitado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
