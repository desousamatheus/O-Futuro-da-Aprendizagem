// Aguarda o carregamento do documento
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('btn-action');

    // Adiciona um evento de clique ao botão
    button.addEventListener('click', () => {
        // Exemplo de interação: Alerta amigável
        alert('🚀 Rumo ao futuro! Você está sendo redirecionado para o nosso conteúdo de tecnologia e educação.');
        
        // Se quiser redirecionar para outra página no futuro, use a linha abaixo:
        // window.location.href = "https://seublog.com/futuro-da-aprendizagem";
    });
});
