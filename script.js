<!-- JS Script -->
<script>
const form = document.getElementById('helloForm');
const msg = document.getElementById('formMessage');

form.addEventListener('submit', function(e){
    e.preventDefault();
    msg.textContent = "Thank you! Your message has been sent.";
    form.reset();
});
</script>

