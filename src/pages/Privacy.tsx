export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto w-full space-y-6 animate-fade-in prose prose-slate">
      <h1 className="text-3xl font-semibold tracking-tight text-primary mb-8">
        Política de Privacidade
      </h1>

      <div className="text-muted-foreground space-y-4 leading-relaxed">
        <p>
          <strong>Última atualização:</strong> 04 de Março de 2026
        </p>

        <h3 className="text-xl font-medium text-foreground mt-8 mb-4">1. Coleta de Dados</h3>
        <p>
          O Sensus Foco coleta apenas os dados estritamente necessários para a prestação do serviço
          de assistência executiva. Isso inclui dados de perfil (nome, e-mail corporativo) e o
          conteúdo das conversas geradas durante as sessões.
        </p>

        <h3 className="text-xl font-medium text-foreground mt-8 mb-4">2. Uso e Sigilo</h3>
        <p>
          As informações discutidas nas interações com a IA são tratadas com o mais alto grau de
          confidencialidade. Não utilizamos seus inputs estratégicos para treinar modelos abertos
          públicos. O processamento é realizado de forma segura e isolada.
        </p>

        <h3 className="text-xl font-medium text-foreground mt-8 mb-4">3. Exclusão de Dados</h3>
        <p>
          Você possui controle total sobre suas informações. Ao solicitar a exclusão da sua conta,
          aplicamos o princípio de eliminação em cascata (cascade delete), removendo permanentemente
          todos os históricos, inputs e configurações vinculadas ao seu perfil de nossos servidores
          de forma irreversível.
        </p>
      </div>
    </div>
  )
}
