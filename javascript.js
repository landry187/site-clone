// pour la fenetre cachee dans le header ou entete //
function toggleMenu() {
    const menu = document.getElementById('fenetre');
    menu.classList.add('active');
}
    document.addEventListener('mouseover',function(e){
        const menu=document.getElementById('fenetre');
        const king=document.getElementById('king');
        const fenetre=document.getElementById('fenetre');
       
        if (!king.contains(e.target) && !fenetre.contains(e.target)){
            menu.classList.remove('active')
        }
    
 });