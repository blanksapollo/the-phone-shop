import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Samsung A16',
            price: 18000,
            description: 'The best budget phone',
            long_description: 'The best phone',
            image: '/image/Samsung A16.jpg',
            brand: 'Samsung',
            quantity: 20
        },
        {
            name: 'Asus Rog 9',
            price: '120,000',
            description:' the best gaming phone ',
            long_description:'the best gaming phone',
            image: '/images/Asus-Rog-9.jpg',
            brand: 'Asus Rog',
            Quantity: 5
        },
        {
            name: 'Google pixel 9',
            price: '85,000',
            description:'',
            long_description:'',
            image:'/images/Googe pixel 9(1).jpg',
            brand:'Google',
            Quantity: 12
        }
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})