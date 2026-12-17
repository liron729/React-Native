import React, { useLayoutEffect, useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/Product';

const products = [
    {
        id: 'ipad-8',
        name: 'iPad 8',
        category: 'Tablet',
        description: 'A versatile tablet for work, study, and entertainment.',
        price: 880,
        imageUri: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=85',
        color: '#E8F4F7',
    },
    {
        id: 'iphone-x',
        name: 'iPhone X',
        category: 'iPhone',
        description: 'A sleek smartphone with a vivid edge-to-edge display.',
        price: 750,
        imageUri: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=85',
        color: '#F1EFF8',
    },
    {
        id: 'samsung-s21',
        name: 'Samsung S21',
        category: 'Samsung',
        description: 'Powerful performance and a brilliant camera in one.',
        price: 990,
        imageUri: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500&q=85',
        color: '#EDF2F8',
    },
];

const categories = [
    { label: 'Tablet', imageUri: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=240&h=240&q=85' },
    { label: 'Mouse', imageUri: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=240&h=240&q=85' },
    { label: 'Keyboard', imageUri: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=240&h=240&q=85' },
];

function CategoryItem({ imageUri, label }) {
    return (
        <View style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
                <Image source={{ uri: imageUri }} style={styles.categoryImage} resizeMode="cover" />
            </View>
            <Text style={styles.categoryLabel}>{label}</Text>
        </View>
    );
}

function BottomTab({ active, icon, label, onPress }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={onPress}
            style={[styles.tab, active && styles.activeTab]}
        >
            <Text style={styles.tabIcon}>{icon}</Text>
            <Text style={[styles.tabLabel, active && styles.activeTabLabel]}>{label}</Text>
        </Pressable>
    );
}

export default function Home({ navigation }) {
    const [activeTab, setActiveTab] = useState('Home');
    const { width } = useWindowDimensions();
    const horizontalPadding = width >= 600 ? 32 : 20;
    const contentStyle = useMemo(() => ({ paddingHorizontal: horizontalPadding }), [horizontalPadding]);

    useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
    }, [navigation]);

    const listHeader = (
        <View style={contentStyle}>
            {activeTab === 'Home' ? (
                <>
                    <View style={styles.categories}>
                        {categories.map((category) => <CategoryItem key={category.label} {...category} />)}
                    </View>
                    <View style={styles.sectionHeading}>
                        <Text style={styles.sectionTitle}>Most Popular</Text>
                        <Text style={styles.sectionNote}>Top picks for you</Text>
                    </View>
                </>
            ) : (
                <View style={styles.productsHeading}>
                    <Text style={styles.sectionTitle}>All Products</Text>
                    <Text style={styles.sectionNote}>Our curated collection</Text>
                </View>
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.navy} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{activeTab}</Text>
            </View>

            <FlatList
                style={styles.list}
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={contentStyle}>
                        <ProductCard product={item} />
                    </View>
                )}
                ListHeaderComponent={listHeader}
                ListFooterComponent={activeTab === 'Home' ? (
                    <View style={[styles.footer, contentStyle]}>
                        <Pressable
                            accessibilityRole="button"
                            onPress={() => setActiveTab('Products')}
                            style={({ pressed }) => [styles.viewMoreButton, pressed && styles.buttonPressed]}
                        >
                            <Text style={styles.viewMoreText}>View More</Text>
                            <Text style={styles.viewMoreArrow}>›</Text>
                        </Pressable>
                    </View>
                ) : null}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <View style={styles.bottomBar}>
                <BottomTab active={activeTab === 'Home'} icon="⌂" label="Home" onPress={() => setActiveTab('Home')} />
                <BottomTab active={activeTab === 'Products'} icon="▦" label="Products" onPress={() => setActiveTab('Products')} />
            </View>
        </SafeAreaView>
    );
}

const COLORS = {
    navy: '#343F55',
    cyan: '#20C7E9',
    text: '#263248',
    muted: '#929BAB',
    background: '#F7F9FC',
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.navy,
    },
    header: {
        height: 62,
        paddingHorizontal: 22,
        justifyContent: 'center',
        backgroundColor: COLORS.navy,
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: '700',
        letterSpacing: 0.2,
    },
    listContent: {
        paddingBottom: 18,
    },
    list: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    categories: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 23,
        paddingBottom: 25,
    },
    categoryItem: {
        flex: 1,
        alignItems: 'center',
    },
    categoryIcon: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    categoryImage: {
        width: '100%',
        height: '100%',
    },
    categoryLabel: {
        color: COLORS.text,
        fontSize: 13,
        fontWeight: '600',
        marginTop: 9,
    },
    sectionHeading: {
        paddingTop: 1,
        paddingBottom: 14,
    },
    productsHeading: {
        paddingTop: 23,
        paddingBottom: 16,
    },
    sectionTitle: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: '800',
    },
    sectionNote: {
        color: COLORS.muted,
        fontSize: 12,
        marginTop: 4,
    },
    footer: {
        paddingTop: 5,
    },
    viewMoreButton: {
        minHeight: 50,
        paddingHorizontal: 20,
        borderRadius: 13,
        backgroundColor: COLORS.cyan,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    buttonPressed: {
        opacity: 0.8,
    },
    viewMoreText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '800',
    },
    viewMoreArrow: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '600',
        marginLeft: 8,
        marginTop: -2,
    },
    bottomBar: {
        minHeight: 64,
        paddingHorizontal: 28,
        backgroundColor: COLORS.navy,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    tab: {
        minWidth: 96,
        height: 48,
        borderRadius: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
    },
    activeTab: {
        backgroundColor: '#46536B',
    },
    tabIcon: {
        color: '#FFFFFF',
        fontSize: 21,
        marginRight: 7,
    },
    tabLabel: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    activeTabLabel: {
        color: COLORS.cyan,
    },
});