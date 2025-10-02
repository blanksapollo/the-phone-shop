import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/Components/Home.vue'
import Login from '@/Components/Login.vue'
import Orders from '@/Components/Orders.vue'
import ProductDetails from '@/Components/ProductDetails.vue'
import Products from '@/Components/Products.vue'
import Profile from '@/Components/Profile.vue'
import SignUp from '@/Components/SignUp.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
{  
  name:'home',
  path:'/',
  component: Home
},
{
  name:'product',
  path:'/products',
  component: Products
},
{
  name:'login',
  path:'/login',
  component: Login
},
{
  name:'orders',
  path:'/orders',
  component: Orders
},
{
  name:'productdetails',
  path:'/productdetails',
  component: ProductDetails
},
{
  name:'signup',
  path:'/signup',
  component: SignUp
},
{
  name:'profile',
  path:'/profile',
  component: Profile

}
  ],
})

export default router
