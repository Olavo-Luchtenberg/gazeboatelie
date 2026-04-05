import Link from "next/link"
import { RefreshCw, CheckCircle, XCircle, AlertCircle } from "lucide-react"

export default function ReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-12">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">Trocas e Devoluções</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Trocas e Devoluções</h1>

      <div className="prose prose-lg max-w-none">
        {/* Guarantee */}
        <div className="bg-primary/10 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <RefreshCw className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground m-0">Garantia de Satisfação</h2>
          </div>
          <p className="text-muted-foreground m-0">
            Você tem até <strong>7 dias</strong> após o recebimento do produto para solicitar troca
            ou devolução, conforme o Código de Defesa do Consumidor.
          </p>
        </div>

        {/* When to Return */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Quando posso solicitar?</h2>
        <div className="grid gap-4 mb-8">
          <div className="border border-green-200 bg-green-50 rounded-lg p-4 flex items-start gap-4">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground">Aceitamos trocas e devoluções quando:</h3>
              <ul className="text-muted-foreground text-sm mt-2 space-y-1">
                <li>• O produto chegou com defeito de fabricação</li>
                <li>• O produto é diferente do que foi anunciado</li>
                <li>• O produto chegou danificado durante o transporte</li>
                <li>• Você se arrependeu da compra (direito de arrependimento)</li>
              </ul>
            </div>
          </div>
          <div className="border border-red-200 bg-red-50 rounded-lg p-4 flex items-start gap-4">
            <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground">Não aceitamos trocas e devoluções quando:</h3>
              <ul className="text-muted-foreground text-sm mt-2 space-y-1">
                <li>• O produto foi usado ou danificado pelo cliente</li>
                <li>• O prazo de 7 dias foi ultrapassado</li>
                <li>• O produto não está em sua embalagem original</li>
                <li>• Produtos personalizados sob encomenda</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Process */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Como solicitar?</h2>
        <ol className="space-y-4 mb-8">
          <li className="flex items-start gap-4">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
              1
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Entre em contato</h3>
              <p className="text-muted-foreground text-sm">
                Envie um e-mail para{" "}
                <a href="mailto:contato@gazeboatelie.com.br" className="text-primary">
                  contato@gazeboatelie.com.br
                </a>{" "}
                ou entre em contato pelo WhatsApp informando o número do pedido e o motivo da
                solicitação.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
              2
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Aguarde nossa análise</h3>
              <p className="text-muted-foreground text-sm">
                Nossa equipe irá analisar a solicitação e responder em até 2 dias úteis com as
                instruções para envio do produto.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
              3
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Envie o produto</h3>
              <p className="text-muted-foreground text-sm">
                Embale o produto de forma segura e envie para o endereço indicado. O frete de
                devolução é por nossa conta em caso de defeito.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
              4
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Receba o reembolso ou troca</h3>
              <p className="text-muted-foreground text-sm">
                Após recebermos e verificarmos o produto, processaremos a troca ou o reembolso em
                até 5 dias úteis.
              </p>
            </div>
          </li>
        </ol>

        {/* Refund */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Sobre o Reembolso</h2>
        <div className="bg-secondary/50 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-muted-foreground text-sm space-y-2">
              <p>
                O reembolso será feito na mesma forma de pagamento utilizada na compra.
              </p>
              <p>
                Para pagamentos com cartão de crédito, o estorno pode levar de 1 a 2 faturas para
                aparecer, dependendo da operadora.
              </p>
              <p>
                Para pagamentos via PIX ou boleto, o reembolso será feito via transferência
                bancária.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-primary/10 rounded-lg p-6">
          <p className="text-muted-foreground m-0">
            Ainda tem dúvidas sobre trocas e devoluções?{" "}
            <Link href="/contato" className="text-primary hover:underline">
              Entre em contato
            </Link>{" "}
            com nossa equipe!
          </p>
        </div>
      </div>
    </div>
  )
}
