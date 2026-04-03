document.addEventListener('DOMContentLoaded', () => {
    const btnAdd = document.getElementById('btnAdd');
    const btnClear = document.getElementById('btnClear');

    // Lógica para añadir (esta ya te funciona bien)
    btnAdd.addEventListener('click', () => {
        const day = document.getElementById('day').value;
        const activity = document.getElementById('activity').value;
        const start = document.getElementById('start-time').value;
        const end = document.getElementById('end-time').value;

        if (activity === "") return alert("Escribe algo");

        const liDay = document.getElementById(`li-${day}`);
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `<strong>${start}-${end}</strong>: ${activity}`;
        liDay.appendChild(item);
        document.getElementById('activity').value = "";
    });

    // Lógica para LIMPIAR (Corregida)
    btnClear.addEventListener('click', () => {
        // Buscamos TODOS los elementos que creamos antes
        const items = document.querySelectorAll('.activity-item');
        
        // Los borramos uno por uno
        items.forEach(i => i.remove());
        
        console.log("Limpieza completada");
    });
});