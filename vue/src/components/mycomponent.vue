<script setup>
    defineProps(['msg'])
    import {loggedUser} from '../stores/myAppStatus.js'
</script>

<template>
    Benvenuto, {{ loggedUser.username }}!
    <h2>{{ msg || 'No props passed yet' }}</h2>

    
    <h1 id="titolo">EasyLib</h1> <!-- Heading -->
        <div class="w-md">
            <div class="chat chat-start">
                <div class="chat-bubble">
                    It's over Anakin,
                    <br />
                    I have the high ground.
                </div>
            </div>
            <div class="chat chat-end">
                <div class="chat-bubble">You underestimate my power!</div>
            </div>
        </div>
        <p>Here is the list of books.</p> <!-- Paragraph -->
        <ul id="books" class="list borded"> <!-- List -->
            <li> <!-- List element -->
                <a href="./api/v1/books/1">Book 1</a> <!-- Hyperlink, the `href` attribute -->
            </li>
            <li> <!-- List element -->
                <a href="./api/v1/books/2">Book 2</a> <!-- Hyperlink, the `href` attribute -->
            </li>
        </ul>
</template>