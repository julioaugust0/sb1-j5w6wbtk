import { Search } from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full mb-6 shadow-lg">
          <Search className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Existe dinheiro do governo e de instituições{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
            esperando por você
          </span>
          . Vamos encontrá-lo?
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Descubra todos os benefícios sociais (federais, estaduais, municipais e até privados)
          disponíveis para você e sua família na sua região. Responda algumas perguntas e veja
          na hora quantos benefícios você pode ter direito.
        </p>

        <div className="space-y-4 pt-8">
          <button
            onClick={onStart}
            className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-xl font-semibold px-12 py-5 rounded-full hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            <Search className="w-6 h-6" />
            INICIAR PESQUISA GRATUITA
          </button>

          <p className="text-gray-500 text-sm">
            Rápido, seguro e 100% online.
          </p>
        </div>

        <div className="pt-12 flex justify-center gap-12 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600">5.000+</div>
            <div className="text-sm text-gray-600">Programas analisados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-emerald-600">100%</div>
            <div className="text-sm text-gray-600">Gratuito e seguro</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-600">3 min</div>
            <div className="text-sm text-gray-600">Para completar</div>
          </div>
        </div>
      </div>
    </div>
  );
}
