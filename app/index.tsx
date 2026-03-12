import { Text, TouchableOpacity, View ,Image,ScrollView} from "react-native";

import axios from "axios";
import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";


type students = {
  id:number,
  first_name:string,
  last_name:string,
  course: string,
  year_level : string,
  profile_image: string
}

export default function Index() {
  const [students, setStudents] = useState<students[]>([]); 

  const getStudent = async () => {
    try {
      const response = await axios.get('http://192.168.56.1:8001/api/students');
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getStudent();
    }, []),
  );

  const handleDelete = async (id: number) => {
    await axios.post(`http://192.168.56.1:8001/api/students/destroy/${id}`);
    getStudent();
  }

  return (
    <ScrollView>
      <View className="p-6">
        {students.map((stud) => (
          <TouchableOpacity onPress={()=>router.navigate(`/update/${stud.id}`)} >
           <View key={stud.id} className="bg-blue-300 rounded-xl mt-10">
              <View className="">
                  <Image className="h-80  rounded-xl"
                
                source={{
                  uri: `http://192.168.56.1:8001/storage/${stud.profile_image}`
                }}
                />
              </View>
              <View className="ml-2 mt-6">
                <Text className="text-4xl ">{stud.first_name} {stud.last_name}</Text>
                 <Text className="text-2xl">Course: {stud.course}</Text>
                 <Text className="text-2xl">Year: {stud.year_level}</Text>
              </View>
              <TouchableOpacity onPress={()=> handleDelete(Number(stud.id))} className="mb-8 items-center justify-center">
                <Text className="p-4 w-40 bg-red-600 rounded-full ml-[50%] color-white text-center">Delete</Text>
            </TouchableOpacity>
           </View>
             
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={()=>router.navigate('/create')} className="w-[100%] bg-green-400 h-20 items-center justify-center rounded-full">
        <Text className="text-4xl color-white">Create</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
