// import React, { useEffect, FC, useState } from "react";
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   Image,
//   View,
//   TouchableOpacity,
//   Button,
//   Dimensions,
// } from "react-native";
// const screenWidth = Dimensions.get("window").width;
// const screenHeight = Dimensions.get("window").height;
// function ExecutiveDetail(): React.JSX.Element {
//   const DirectNewRoute = () => {
//     // 路由跳转到/ExcutiveMessage
//     // navigate('/ExcutiveMessage');
//   };
//   return (
//     <ScrollView style={styles.HomeContainer}>
//       <View style={styles.HomeWrapper}>
//         <View style={styles.Banner}>
//           <Image
//             source={require("../../assets/image/Banner2.png")}
//             alt=""
//             style={{ width: screenWidth }}
//           />
//           <View style={styles.BreadCrumb}>
//             <Text style={styles.BreadCrumbText}>Executive Message</Text>
//           </View>
//           <View style={styles.PeopleInfo}>
//             <View style={styles.PeopleInfoContent}>
//               <View style={styles.PeopleInfoLeft}>
//                 <Image
//                   source={require("../../assets/image/avatar.png")}
//                   style={{ width: 56, height: 56 }}
//                 />
//               </View>
//               <View style={styles.PeopleInfoRight}>
//                 <Text style={styles.PeopleInfoRightText1}>LEE YUAN SIONG</Text>
//                 <Text style={styles.PeopleInfoRightText2}>
//                   Group Chief Executive and President,Group
//                 </Text>
//               </View>
//             </View>
//           </View>
//           <View style={styles.EmailIcon}>
//             <Image
//               source={require("../../assets/image/email-open.png")}
//               alt=""
//               style={styles.EmailImage}
//             />
//           </View>
//         </View>

//         {/* description */}
//         <View style={styles.ExecutiveDescriptionContainer}>
//           <Text style={styles.ExecutiveDescription}>
//             A very warm welcome to Bangkok , and the inaugural pd Diamond Club
//             Conference
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             Congratulations ! As one of just 72 qualities, you represent the
//             very best in our Partnership Distribution Community across the
//             region
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             Your unwavering professionalism and deciation in supporting our
//             customers and communties, is essential to helping people live
//             Healther, Longer, Better Lives
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             Innrecognition of your may achievements.our conference themes is
//             Shine with Pride. I am deeply proud of all that you have
//             accomplishied. and I am certain that together. we will reach ever
//             greater heights
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             Asia remains the most dynamic region for life and health insurance
//             globally.There are significant opportunities in each of our markets
//             and we are exceptionally well placed, at exactly the right time,to
//             capture them.
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             is committed to helping you reach your full potential. The PD
//             Diamond Club reflects our high-performance culture,and I am sure you
//             will be inspired to make 2023 your best year yet!
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             I do hope you enjoy the programme we have curated for you.
//           </Text>
//           <Text style={styles.ExecutiveDescription}>
//             Once again.congratulations on your tremendous achievement!
//           </Text>
//         </View>

//         <TouchableOpacity onPress={DirectNewRoute} style={styles.CloseBtn}>
//           <Text style={styles.CloseText}>Close</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   HomeContainer: {
//     display: "flex",
//     flexDirection: "column",
//     flex: 1,
//     overflowY: "auto",
//   },

//   HomeWrapper: {
//     width: screenWidth,
//     height: screenHeight,
//   },

//   Banner: {
//     position: "relative",
//     width: screenWidth,
//   },
//   BreadCrumb: {
//     position: "absolute",
//     left: 25,
//     top: "5%",
//   },
//   BreadCrumbText: {
//     fontSize: 16,
//     fontWeight: 400,
//     color: "#fff",
//     textAlign: "center",
//   },
//   PeopleInfo: {
//     position: "absolute",
//     left: 25,
//     top: 56,
//   },
//   PeopleInfoContent: {
//     display: "flex",
//   },
//   PeopleInfoLeft: {
//     width: 56,
//     height: 5,
//     borderRadius: 8,
//   },
//   PeopleInfoRightText1: {
//     fontSize: 20,
//     fontWeight: 500,
//     marginLeft: 60,
//     color: "#fff",
//   },
//   PeopleInfoRightText2: {
//     marginLeft: 60,
//     fontSize: 13,
//     lineHeight: 16.8,
//     paddingRight: 12,
//     color: "#fff",
//   },
//   EmailIcon: {
//     position: "absolute",
//     left: screenWidth / 2 - 12,
//     width: 45,
//     height: 45,
//     borderRadius: 45,
//     backgroundColor: "#0E1C41",
//     top: "67%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   EmailImage: {
//     width: 24,
//     height: 24,
//   },
//   ExecutiveDescriptionContainer: {
//     padding: 3,
//   },
//   ExecutiveDescription: {
//     lineHeight: 22,
//     fontSize: 14,
//     color: "#000",
//     padding: "0px 20px",
//     position: "relative",
//   },

//   CloseBtn: {
//     width: screenWidth,
//     backgroundColor: "#d31145",
//     height: 54,
//     textAlign: "center",
//     borderRadius: 8,
//     border: "none",
//     outline: "none",
//     marginTop: 10,
//     marginBottom: 15,
//   },
//   CloseText: {
//     textAlign: "center",
//     lineHeight: 54,
//     fontSize: 18,
//     fontWeight: 500,
//     color: "#fff",
//   },
// });

// export default ExecutiveDetail;
