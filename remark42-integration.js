// Intégration Remark42 en JavaScript vanilla
class Remark42Integration {
    constructor(config) {
        this.config = config;
        this.isLoaded = false;
        this.error = null;
    }

    async init() {
        try {
            // Détruire l'instance précédente si elle existe
            if (window.REMARK42) {
                window.REMARK42.destroy();
            }

            // Configuration AVANT de charger le script
            window.remark_config = {
                site_id: 'local',
                host: 'http://localhost:8080',
                url: window.location.origin + window.location.pathname,
                page_id: this.config.gameId || 'game-123',          
                page_title: this.config.gameTitle || 'Game Title',      
                theme: 'dark',
                locale: 'fr',
                simple_view: false,
                components: ['embed']
                // PAS de token en mode anonyme !
            };

            console.log('✅ Remark42 config:', window.remark_config);

            // Charger le script Remark42
            this.loadRemark42Script();

            // Attendre que le widget soit chargé
            await this.waitForRemark42ToLoad();

        } catch (error) {
            console.error("Error initializing Remark42:", error);
            this.showError(error.message);
        }
    }

    loadRemark42Script() {
        // Utiliser le loader officiel
        const script = document.createElement('script');
        script.innerHTML = `
            !function(e,n){
                for(var o=0;o<e.length;o++){
                    var r=n.createElement("script"),
                    c=".js",
                    d=n.head||n.body;
                    "noModule"in r?(r.type="module",c=".mjs"):r.async=!0,
                    r.defer=!0,
                    r.src=remark_config.host+"/web/"+e[o]+c,
                    d.appendChild(r)
                }
            }(remark_config.components||["embed"],document);
        `;
        document.body.appendChild(script);
        console.log('✅ Remark42 script injection started');
    }

    waitForRemark42ToLoad() {
        return new Promise((resolve, reject) => {
            const checkInterval = setInterval(() => {
                if (window.REMARK42 && document.getElementById('remark42')) {
                    this.isLoaded = true;
                    console.log('✅ Remark42 widget loaded successfully');
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 100);

            // Timeout après 10 secondes
            setTimeout(() => {
                clearInterval(checkInterval);
                if (!window.REMARK42) {
                    reject(new Error('Timeout: Remark42 failed to load'));
                }
            }, 10000);
        });
    }

    showError(errorMessage) {
        const container = document.getElementById('remark42-container');
        if (container) {
            container.innerHTML = `
                <div style="margin: 20px 0; padding: 20px; background-color: #fff3cd; border: 1px solid #ffc107; border-radius: 8px;">
                    <h3 style="margin-bottom: 10px; color: #856404;">Commentaires non disponibles</h3>
                    <p style="color: #856404; font-size: 14px;">
                        ${errorMessage}
                    </p>
                </div>
            `;
        }
    }

    destroy() {
        if (window.REMARK42) {
            window.REMARK42.destroy();
        }
    }
}

// Fonction utilitaire pour initialiser Remark42 sur une page
function initRemark42Comments(gameId, gameTitle) {
    const integration = new Remark42Integration({
        gameId: gameId,
        gameTitle: gameTitle
    });

    integration.init();

    return integration;
}