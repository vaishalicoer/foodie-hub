<template>
<div class="admin">

<h1>Admin Dashboard</h1>

<div class="card">

<h3>Add Food Item</h3>

<input v-model="foodName" placeholder="Food name" />
<input v-model="foodPrice" placeholder="Food price" />

<button @click="addFood">Add Food</button>

</div>

<div class="card">

<h3>Food List</h3>

<ul>
<li v-for="(item,index) in foods" :key="index">
{{ item.name }} - ₹{{ item.price }}

<button @click="deleteFood(index)">Delete</button>

</li>
</ul>

</div>

</div>
</template>

<script>
export default {
name: "AdminPage",

data() {
return {
foodName: "",
foodPrice: "",
foods: []
}
},

methods: {

addFood() {

if (this.foodName && this.foodPrice) {

this.foods.push({
name: this.foodName,
price: this.foodPrice
})

this.foodName = ""
this.foodPrice = ""

}

},

deleteFood(index) {

this.foods.splice(index, 1)

}

}

}
</script>

<style scoped>

.admin{
width:500px;
margin:auto;
text-align:center;
}

.card{
border:1px solid #ccc;
padding:20px;
margin:20px;
}

input{
display:block;
margin:10px auto;
padding:10px;
width:80%;
}

button{
padding:8px 15px;
background:green;
color:white;
border:none;
cursor:pointer;
margin:5px;
}

</style>