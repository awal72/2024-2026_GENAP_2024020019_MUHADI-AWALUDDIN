$(document).ready(function(){
    $('.menu-toggle').click(function(){
        $('.nav-links').toggleClass('active');
    });
    $('#contactForm, #admissionForm').submit(function(e){
        e.preventDefault();
        alert('Berhasil terkirim! Terima kasih.');
        this.reset();
    });
});