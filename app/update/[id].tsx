import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from 'expo-router';
import axios from 'axios';

type students = {
  id:number,
  first_name:string,
  last_name:string,
  course: string,
  year_level : string,
  profile_image: string
}


export default function Update() {
    const {id} = useLocalSearchParams();
    const [first_name, setFirstName] = useState("");
    const [last_name, setLastName] = useState("");
    const [course, setCourse] = useState("");
    const [year_level, setYearLevel] = useState("");
    const [profile_image, setProfilePicture] = useState<any>(null);
    const [errors, setErrors] = useState<any>([]);
    const [message, setMessage] = useState("");
    const [students, setStudents] = useState<students>();

    const getStudent= async () => {
    const response = await axios.get(
      `http://192.168.56.1:8001/api/students/${id}`,
    );
    setStudents(response.data);
  };

   useEffect(() => {
    if (students) {
     setFirstName(students.first_name);
     setLastName(students.last_name);
     setCourse(students.course);
     setYearLevel(students.year_level);
    }
  }, [students]);

    useEffect(() => {
    getStudent();
  }, []);

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if(!permissionResult.granted) {
             Alert.alert(
                "Permission required",
                "Permission to access the media library is required.",
            );
            return; 
        }

        let result = await ImagePicker.launchImageLibraryAsync({ //returns an array called assets 
            mediaTypes: ["images"], // types of files are allowed e.g. images,videos,all
            allowsEditing: true, // let user crop the image before selecting it
            aspect: [4,3], //defines crop ratio when editing is enabled
            quality: 1, //controls image compression
        })

        if(!result.canceled) {
        setProfilePicture(result.assets[0]); //assets will be null
       }
    };

    
    const handleSubmit = async () => {
      try {
        const response = await axios.post(
          `http://192.168.56.1:8001/api/students/edit/${id}`,
          { 
            first_name,
            last_name,
            course,
            year_level,
            profile_image: profile_image?.file
          },
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );
        setMessage(response.data.message);
        router.navigate('/');
      } catch (error: any) {
        setErrors(error.response.data.errors);
      }
    };
 
  return (
    <View>
            <View>
      {message && (
        <Text className="h-10 bg-green-500 items-center justify-center">
          {message}
        </Text>
      )}
      </View>
        <View>
            <Text>Firstname</Text>
            <TextInput 
            value={first_name}
            onChangeText={setFirstName}
            style={styles.InputDesign}></TextInput>
                    {errors.first_name && (
          <Text className="text-red-500">{errors.first_name[0]}</Text>
        )}
        </View>

        <View>
            <Text>Lastname</Text>
            <TextInput 
            value={last_name}
            onChangeText={setLastName}
            style={styles.InputDesign}></TextInput>
                    {errors.last_name && (
          <Text className="text-red-500">{errors.last_name[0]}</Text>
        )}
        </View>

        <View>
            <Text>Course</Text>
            <TextInput 
            value={course}
            onChangeText={setCourse}
            style={styles.InputDesign}></TextInput>
                    {errors.course && (
          <Text className="text-red-500">{errors.course[0]}</Text>
        )}
        </View>

        <View>
            <Text>YearLevel</Text>
            <TextInput 
            value={year_level}
            onChangeText={setYearLevel}
            style={styles.InputDesign}></TextInput>
                    {errors.year_level && (
          <Text className="text-red-500">{errors.year_level[0]}</Text>
        )}
        </View>
              <View>
        <TouchableOpacity
          onPress={pickImage}
          className="h-12 bg-blue-500 items-center justify-center"
        >
          <Text className="text-white">Browse Image</Text>
        </TouchableOpacity>
        {errors.profile_image && (
          <Text className="text-red-500">{errors.profile_image[0]}</Text>
        )}
      </View>

              {profile_image && (
        <Image
          className="h-24"
          source={{
            uri: profile_image.uri,
          }}
        />
      )}
            <View>
        <TouchableOpacity
          onPress={handleSubmit}
          className="h-12 bg-green-500 items-center justify-center"
        >
          <Text className="text-white">Submit</Text>
        </TouchableOpacity>
      </View>
      
    </View>
  )
     };

const styles = StyleSheet.create({
    InputDesign:{width:400, height:40, borderWidth:2 , borderRadius: 6, marginLeft:6}
})