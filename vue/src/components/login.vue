<script setup>
    import {loggedUser} from '../stores/myAppStatus.js'
</script>

<template>
    Benvenuto, {{ loggedUser.username }}!
    Username:<input type="text"></input>
    Password:<input type="password"></input>
    <button>Login</button>
</template>