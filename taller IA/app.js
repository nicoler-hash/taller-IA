const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navMenu.classList.toggle('hidden');
});


// URL corregida apuntando a la REST API de Firebase
const FIREBASE_URL = 'https://trendgear-6e1bd-default-rtdb.firebaseio.com/ventas.json';


async function cargarDatosTrendGear() {
    const container = document.getElementById('data-container');
    
    try {
        const respuesta = await fetch(FIREBASE_URL);
        
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        
        const datos = await respuesta.json();
        
        
        container.innerHTML = '';
        
       
        const registros = Object.values(datos || {});
        
        if (registros.length === 0) {
            container.innerHTML = '<p>No hay datos disponibles en Firebase.</p>';
            return;
        }

        
        registros.forEach(registro => {
            const montoFormateado = `$${parseFloat(registro["Amount Spent"]).toFixed(2)}`;
            
            const cardHTML = `
                <div class="card">
                    <h3>${registro.Name}</h3>
                    <p><strong>ID:</strong> ${registro["Customer ID"]}</p>
                    <p><strong>Producto:</strong> ${registro["Product Purchased"]}</p>
                    <p><strong>Fecha:</strong> ${registro["Purchase Date"]}</p>
                    <p><strong>Status:</strong> ${registro["Membership Status"]}</p>
                    <div class="price">${montoFormateado}</div>
                </div>
            `;
            
           
            container.innerHTML += cardHTML;
        });

    } catch (error) {
        
        console.error("Error de conexión con Firebase:", error);
        container.innerHTML = `
            <div style="color: #ff4444; border: 1px solid #ff4444; padding: 1rem; border-radius: 4px;">
                <p><strong>Error de Conexión:</strong> No se pudo cargar el dataset.</p>
                <p>Por favor verifica la consola (F12) e instruye a la IA con el error exacto para depurar.</p>
            </div>
        `;
    }
}


document.addEventListener('DOMContentLoaded', cargarDatosTrendGear);