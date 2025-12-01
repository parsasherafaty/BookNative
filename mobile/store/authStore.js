import {create} from "zustand"
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_URL} from "@/constants/local"
import {Link , useRouter} from "expo-router"

export const useAuth = create((set)=>({
    user : null, 
    token : null,
    isLoading : false,
    register : async(username , email, password)=>{
        set({isLoading : true})
        try {
            const response =  await fetch(`${API_URL}/api/auth/register` , {
                method : "POST",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify({username,email,password})
            })

            // const response = await axios.post("http://192.168.1.102:3000/api/auth/register",{username,email,password});

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Something went wrong");
            }

            await AsyncStorage.setItem("user" , JSON.stringify(data.user));
            await AsyncStorage.setItem("token" , data.token);

            set({user : data.user , token : data.token , isLoading : false});

            return {success : true};
        } catch (error) {
            set({isLoading : false});
            console.log(error);
            return {success : false , error : error.message};
        }
    },
    checkAuth : async()=>{
        try {
            const token = await AsyncStorage.getItem("token");
            const userJson = await AsyncStorage.getItem("user");
            const user = JSON.parse(userJson) || null; 

            set({token , user});
        } catch (error) {
            console.log(error);
        }
    },
    login : async(email,password)=>{
        set({isLoading : true})
        try {
            const response = await fetch(`${API_URL}/api/auth/login` , {
                method : "POST",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify({email,password})
            })
            
            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Something went wrong");
            }

            await AsyncStorage.setItem("user" , JSON.stringify(data.user));
            await AsyncStorage.setItem("token" , data.token);
            
            set({user : data.user , token : data.token , isLoading : false});

            return {success : true};

        } catch (error) {
            console.log(error);
            return {success : false , error : error.message};
        }
    },
    logout : async()=>{
        try {
            await AsyncStorage.removeItem("token");
            await AsyncStorage.removeItem("user");
            set({user : null , token : null});
        } catch (error) {
            console.log(error)
        }
    }
}));

// zustand is like context in react