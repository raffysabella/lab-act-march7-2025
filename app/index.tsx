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
      <View>
        {students.map((stud) => (
          <TouchableOpacity onPress={()=>router.navigate(`/update/${stud.id}`)}>
           <View key={stud.id}>
              <View style={{display:'flex', flexDirection:'row' }}>
                  <Image style={{height:20, width:20}}
                source={{
                  uri: `http://192.168.56.1:8001/storage/${stud.profile_image}`
                }}
                />
              </View>
              <View>
                <Text>{stud.first_name}</Text>
                 <Text>{stud.last_name}</Text>
                 <Text>{stud.course}</Text>
                 <Text>{stud.year_level}</Text>
              </View>
           </View>
             <TouchableOpacity onPress={()=> handleDelete(Number(stud.id))}>
                <Text>Delete</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={()=>router.navigate('/create')}>
        <Text>Create</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
