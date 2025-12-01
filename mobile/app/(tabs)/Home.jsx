import { API_URL } from '@/constants/local';
import { useAuth } from '@/store/authStore';
import { useEffect, useState } from 'react';
import { Image, View , Text , ScrollView, FlatList, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import {formatPublishDate} from "@/lib/utils"
import Loader from "@/components/Loader"

export default function Home() {

  const {token} = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchBooks = async(pageNum=1 , refresh=false)=>{
    try {
      if(refresh){
        setRefreshing(true)
      }else if(pageNum===1){
        const response = await fetch(API_URL + `/api/books?page=${pageNum}&limit=5` , {
          method : "GET",
          headers : {
            token : token,
            "Content-Type" : "application/json"
          }
        })

        const data = await response.json();

        if(!response.ok){
          throw new Error(data.message || "Something went wrong");
        }

        setBooks(data.books);

        setHasMore(pageNum < data.totalPages);
        setPage(pageNum);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error" , error.message)
    }finally{
      if(refresh){
        setRefreshing(false);
      }else{
        setLoading(false);
      }
    }
  }

  const renderBook = ({item})=>{

    // console.log(item);
    return(
      <View className='w-[88%] rounded-lg mx-auto my-4 bg-white p-4 mt-2 shadow-xl shadow-green-500'>

        <View className='flex flex-row gap-3 justify-start items-center'>
          <Image className='w-12 h-12' source={{uri : item.user.profileImage.replace("/svg","/png")}}/>
          <Text className='text-green-800 font-medium'>{item.user.username}</Text>
        </View>

        <View className='w-full p-3 h-auto my-1'>
        <Image className='rounded-lg w-full h-[200px]' source={{ uri: item.image }} onLoad={() => console.log('✅ Image loaded')} onError={(err) => console.log('❌ Image error:', err.nativeEvent)}/>
        </View>

        <View>
          <Text className='font-medium text-green-700'>{item.title}</Text>
          <View className='flex flex-row mt-2'>{renderRatingStarts(item.rating)}</View>
          <Text className='text-green-700 mt-2'>{item.caption}</Text>
          <Text className='mt-2 text-gray-400'>Shared on {formatPublishDate(item.createdAt)}</Text>
        </View>
      </View>
    )
  }

  const renderRatingStarts = (rating)=>{
    const stars = [];
    for(let i = 1 ; i <= 5 ; i++){
      stars.push(
        <Ionicons style={{marginRight : 2}}  name={i <= rating ? "star" : "star-outline"} size={16} color={i <= rating ? "#FFD500" : "gray"} />
      )
    }
    return stars;
  }

  const handleLoadMore = async()=>{
    if(hasMore && !loading && !refreshing){
      await fetchBooks(page + 1)
    }
  }

  useEffect(()=>{
    fetchBooks();
  },[])

  // console.log(books)

  if(loading) return <Loader/>

  return (
    <SafeAreaView className="h-full bg-green-50">
        <FlatList className='h-full' data={books} renderItem={renderBook} ListEmptyComponent={
          <View className='w-full h-auto flex flex-col gap-3 justify-center items-center mt-20'>
            <Ionicons name='book-outline' size={60} color="green"/>
            <Text className='text-green-700 font-medium text-xl'>No recommendation yet</Text>
            <Text className='text-green-500 opacity-70'>Be the first to share a book!</Text>
          </View>
        } ListFooterComponent={
          hasMore && books.length > 0 ? (
            <ActivityIndicator size={small} color="#A3A3A3"/>
          ) : null
        } ListHeaderComponent={
          <View className='w-full py-10'>
          <Text className='text-center text-2xl font-bold text-green-500'>BookWorld</Text>
          <Text className='text-center text-green-800 mt-2'>Discover great reads from the community</Text>
          </View>
        } refreshControl={<RefreshControl refreshing={refreshing} onRefresh={()=>fetchBooks(1,true)}/>} onEndReached={handleLoadMore} onEndReachedThreshold={0.1}  keyExtractor={(item)=>item._id} showsVerticalScrollIndicator={false}/>
    </SafeAreaView>
  );
}

