import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const About = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text>Welcome to the About Screen</Text>
            <Button
                title="Go back to home Screen"
                onPress={() => navigation.navigate("Home")}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});

export default About;