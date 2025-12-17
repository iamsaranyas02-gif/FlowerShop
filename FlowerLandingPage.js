import React from 'react';
import { View, Text, Image, Button, TextInput, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function FlowerlandingPage() {
  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
      <Text style={styles.headerText}>Blooming Flowers</Text>
        <Text style={styles.subHeaderText}>Fresh and Beautiful Flowers Delivered to Your Doorstep</Text>
      <View style={styles.imageContainer}>
        <Image source={{uri: 'https://wallpapershome.com/images/pages/pic_h/10299.jpg'}}
        style= {styles.image}>
        </Image>
   </View>
   <View style={styles.searchContainer}>
    <TextInput
        style={styles.textInput}
        placeholder='Search for flowers...'/>
   </View>
   <View>
    <View  style={styles.featuredSection}>
        <Text style={styles.sectionTitle}>
            Featured Flowers
        </Text>
        {/* <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => alert('Shop Now')}>
                <Text style={styles.buttonText}>Shop Now</Text>
            </TouchableOpacity>
        </View> */}
        {/* <Text style={styles.sectionTitle}> 
        Featured Flower</Text> */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal:10}}>
            <View style={styles.flowerCard}>
               <Image
               source={{uri: 'https://cdn.probunga.com/uploads/product/probunga/4892_56_4892.webp'}}
                style={styles.flowerImage}/>
                <Text style={styles.flowerTitle}> White Base</Text>
            </View>
            
       <View style={styles.flowerCard}>
        <Image 
        source={{uri : 'https://images.unsplash.com/photo-1581264692636-3cf6f29655c2?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
        style={styles.flowerImage}
        />
        <Text style={styles.flowerTitle}>Red Rose</Text>
       </View>
       <View style={styles.flowerCard}>
        <Image source={{uri :'https://images.unsplash.com/photo-1686125616977-34f6d5979eb1?q=80&w=1856&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}}
            style={styles.flowerImage}></Image>
        
        <Text style={styles.flowerTitle}>Lily</Text>
       </View>
       <View style={styles.flowerCard}>
            <Image
              source={{ uri: 'https://media.istockphoto.com/id/1418276634/photo/close-up-colorful-tulip-flowers-in-a-field.webp?b=1&s=612x612&w=0&k=20&c=XHOWYWOk5aY-dCF-iu3fc34bNxh1DZfvHZtLhmGFEWE=' }}
              style={styles.flowerImage}
            />
            <Text style={styles.flowerTitle}>Tulip</Text>
          </View>
          <View style={styles.flowerCard}>
            <Image
              source={{ uri: 'https://vermontflorist.com.au/cdn/shop/products/image_568c914a-0dea-4c3b-ac32-44634e125984.jpg?v=1714956093&width=416' }}
              style={styles.flowerImage}
            />
            <Text style={styles.flowerTitle}>Orchid</Text>
          </View>
          <View style={styles.flowerCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1695112691738-5227cabb206f?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
              style={styles.flowerImage}
            />
            <Text style={styles.flowerTitle}>Chrysanthemums</Text>
          </View>
        </ScrollView>
    </View>
   </View>
   <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => alert('Shop Now for Featured Flowers Section')}>
                <Text style={styles.buttonText}>Shop Now</Text>
            </TouchableOpacity>
        </View>
        {/* <Text style={styles.headerText}>Blooming Flowerssssss</Text>
        <Text style={styles.subHeaderText}>Fresh and Beautiful Flowers Delivered to Your Doorstep</Text> */}
      </View>      
    </ScrollView>
  );
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
      backgroundColor: '#fff',
    },
    header: {
    //   alignItems: 'center',
      marginBottom: 10,
    },
    headerText: {
      fontSize: 38,
      fontWeight: 'bold',
    },
    subHeaderText: {
      fontSize: 27,
      color: '#555',
      fontStyle:'italic',
      color:'#f56c6c'
    },
    imageContainer: {
        // width:290,
      alignItems: 'center',
      marginBottom: 10,
    },
    image: {
      width: '100%',
      height: 250,
      resizeMode:'cover',
      borderRadius: 5,
    },
    searchContainer: {
      marginBottom: 10,
    },
    textInput: {
      height: 90,
      borderColor: '#ddd',
      borderWidth: 1,
      borderRadius: 5,
      paddingHorizontal: 10,
      fontSize:25
    },
    featuredSection: {
      marginBottom: 10,
  
    },
    sectionTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    flowerCard: {
        width:290,
      marginRight: 10,
      alignItems: 'center',
    },
    flowerImage: {
      width: 270,
      height: 210,
      borderRadius: 5,
    },
    flowerTitle: {
      marginTop: 5,
      fontSize: 14,
      fontWeight: 'bold',
    },
    buttonContainer: {
      alignItems: 'center',
    },
    button: {
      backgroundColor: '#f56c6c',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
    },
    buttonText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize:'30'
    },
  });
