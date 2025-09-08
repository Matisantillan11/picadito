import { Colors } from '@/constants/Colors'
import useLocation from '@/hooks/useLocation'
import { Ionicons } from '@expo/vector-icons'
import { useCallback, useMemo, useRef, useState } from 'react'
import {
	ActivityIndicator,
	Alert,
	Animated,
	Dimensions,
	FlatList,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	useColorScheme,
	View,
} from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { canchas } from './stadiums'

// Type definitions
interface Stadium {
	id: number
	nombre: string
	precio: number
	direccion: string
	telefono: string
	imagen: string
	horarios: string[]
	coordenadas: [number, number]
	disponible: boolean
	rating: number
	reviews: number
	amenities: string[]
}

export default function HomeScreen() {
	const { location } = useLocation()
	const colorScheme = useColorScheme()

	const [selectedStadium, setSelectedStadium] = useState<Stadium | null>(null)
	const [searchQuery, setSearchQuery] = useState('')
	const [showAllStadiums, setShowAllStadiums] = useState(false)
	const screenHeight = Dimensions.get('window').height
	const slideAnim = useRef(new Animated.Value(screenHeight)).current
	const [cardVisible, setCardVisible] = useState(false)
	const mapRef = useRef<MapView>(null)

	// Filter stadiums based on search query
	const filteredStadiums = useMemo(() => {
		if (!searchQuery.trim()) return []
		return canchas.filter(
			(stadium) =>
				stadium.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
				stadium.direccion.toLowerCase().includes(searchQuery.toLowerCase()),
		)
	}, [searchQuery])

	// Show/hide search results based on query
	const shouldShowSearchResults = searchQuery.trim().length > 0

	const showCard = useCallback(() => {
		setCardVisible(true)
		Animated.timing(slideAnim, {
			toValue: 0,
			duration: 300,
			useNativeDriver: true,
		}).start()
	}, [slideAnim])

	const hideCard = useCallback(() => {
		Animated.timing(slideAnim, {
			toValue: screenHeight,
			duration: 300,
			useNativeDriver: true,
		}).start(() => setCardVisible(false))
	}, [slideAnim, screenHeight])

	const handleMarkerSelect = (markerId: string) => {
		const stadium = canchas.find((c) => c.id.toString() === markerId)

		if (stadium) {
			setSelectedStadium(stadium as Stadium)
			setSearchQuery('')
			showCard()
		}
	}

	const handleMarkerDeselect = useCallback(() => {
		hideCard()
		setSelectedStadium(null)
		setShowAllStadiums(false)
	}, [hideCard])

	const handleStadiumFromSearch = useCallback(
		(stadium: Stadium) => {
			setSelectedStadium(stadium)
			setSearchQuery('')
			setShowAllStadiums(false)

			// Fly to stadium location
			if (mapRef.current) {
				mapRef.current.animateToRegion(
					{
						latitude: stadium.coordenadas[0],
						longitude: stadium.coordenadas[1],
						latitudeDelta: 0.01,
						longitudeDelta: 0.01,
					},
					1000,
				)
			}

			showCard()
		},
		[showCard],
	)

	const handleSearchChange = useCallback(
		(text: string) => {
			setSearchQuery(text)
			if (cardVisible) {
				hideCard()
			}
		},
		[cardVisible, hideCard],
	)

	const handleShowAllStadiums = useCallback(() => {
		setSelectedStadium(null)
		setShowAllStadiums(true)
		setSearchQuery('')
		showCard()
	}, [showCard])

	const handleReservation = useCallback(() => {
		if (selectedStadium) {
			Alert.alert('Hacer Reserva', `¿Deseas hacer una reserva en ${selectedStadium.nombre}?`, [
				{ text: 'Cancelar', style: 'cancel' },
				{
					text: 'Confirmar',
					onPress: () => Alert.alert('¡Reserva confirmada!', `Te contactaremos al ${selectedStadium.telefono}`),
				},
			])
		}
	}, [selectedStadium])

	if (!location) {
		return (
			<View>
				<ActivityIndicator size='large' color={Colors[colorScheme ?? 'light'].primary[700]} />
			</View>
		)
	}

	return (
		<View style={styles.page}>
			{/* Search Bar */}
			<View style={styles.searchContainer}>
				<View style={[styles.searchBar, { borderColor: Colors[colorScheme ?? 'light'].borders[200] }]}>
					<Ionicons
						name='search'
						size={20}
						color={Colors[colorScheme ?? 'light'].borders[400]}
						style={styles.searchIcon}
					/>
					<TextInput
						style={[styles.searchInput, { color: Colors[colorScheme ?? 'light'].text[200] }]}
						placeholder='¿A dónde quieres jugar?'
						placeholderTextColor={Colors[colorScheme ?? 'light'].borders[400]}
						value={searchQuery}
						onChangeText={handleSearchChange}
					/>
					{searchQuery.length > 0 ? (
						<TouchableOpacity onPress={() => handleSearchChange('')}>
							<Ionicons name='close-circle' size={20} color={Colors[colorScheme ?? 'light'].borders[400]} />
						</TouchableOpacity>
					) : (
						<TouchableOpacity onPress={handleShowAllStadiums}>
							<Ionicons name='list' size={20} color={Colors[colorScheme ?? 'light'].borders[400]} />
						</TouchableOpacity>
					)}
				</View>
			</View>

			{/* Search Results */}
			{shouldShowSearchResults && (
				<View style={[styles.searchResults, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
					<FlatList
						data={filteredStadiums}
						keyExtractor={(item) => item.id.toString()}
						renderItem={({ item }) => (
							<TouchableOpacity
								style={[styles.searchResultItem, { borderBottomColor: Colors[colorScheme ?? 'light'].borders[100] }]}
								onPress={() => handleStadiumFromSearch(item as Stadium)}>
								<View style={styles.searchResultContent}>
									<Text style={[styles.searchResultName, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
										{item.nombre}
									</Text>
									<Text style={[styles.searchResultAddress, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
										{item.direccion}
									</Text>
									<View style={styles.searchResultMeta}>
										<View style={styles.ratingContainer}>
											<Ionicons name='star' size={14} color='#FFD700' />
											<Text style={[styles.rating, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
												{item.rating} ({item.reviews})
											</Text>
										</View>
										<Text style={[styles.price, { color: Colors[colorScheme ?? 'light'].primary[600] }]}>
											${item.precio.toLocaleString()}
										</Text>
									</View>
								</View>
							</TouchableOpacity>
						)}
						showsVerticalScrollIndicator={false}
						ListEmptyComponent={
							<View style={styles.emptySearch}>
								<Text style={[styles.emptyText, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
									No se encontraron canchas
								</Text>
							</View>
						}
					/>
				</View>
			)}

			{/* Map */}
			<View style={{ flex: 1 }}>
				<MapView
					ref={mapRef}
					style={styles.map}
					initialRegion={{
						latitude: -31.4201, // Córdoba Capital coordinates
						longitude: -64.1888,
						latitudeDelta: 0.0922,
						longitudeDelta: 0.0421,
					}}
					zoomControlEnabled={true}
					zoomEnabled
					userLocationPriority='high'
					showsMyLocationButton>
					{canchas.map((stadium) => (
						<Marker
							key={stadium.id}
							identifier={stadium.id.toString()}
							coordinate={{
								latitude: stadium.coordenadas[0],
								longitude: stadium.coordenadas[1],
							}}
							onSelect={() => handleMarkerSelect(stadium.id.toString())}>
							<View
								style={[
									styles.customMarker,
									{
										backgroundColor: stadium.disponible
											? Colors[colorScheme ?? 'light'].primary[500]
											: Colors[colorScheme ?? 'light'].borders[400],
									},
								]}>
								<Ionicons name='football' size={16} color='white' />
							</View>
						</Marker>
					))}
				</MapView>

				{/* Stadium Details Card */}

				<Animated.View
					style={[
						styles.card,
						{
							transform: [{ translateY: slideAnim }],
							backgroundColor: Colors[colorScheme ?? 'light'].background,
							display: cardVisible ? 'flex' : 'none',
						},
					]}>
					<View style={styles.cardHandle} />

					<ScrollView style={styles.cardContent} showsVerticalScrollIndicator={false}>
						{showAllStadiums ? (
							// Show all stadiums list
							<>
								<View style={styles.stadiumHeader}>
									<Text style={[styles.stadiumName, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
										Todas las Canchas
									</Text>
									<Text style={[styles.rating, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
										{canchas.length} canchas disponibles
									</Text>
								</View>

								{canchas.map((stadium) => (
									<TouchableOpacity
										key={stadium.id}
										style={[styles.stadiumListItem, { borderBottomColor: Colors[colorScheme ?? 'light'].borders[100] }]}
										onPress={() => handleStadiumFromSearch(stadium as Stadium)}>
										<View style={styles.stadiumListContent}>
											<Text style={[styles.stadiumListName, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
												{stadium.nombre}
											</Text>
											<Text style={[styles.stadiumListAddress, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
												{stadium.direccion}
											</Text>
											<View style={styles.stadiumListMeta}>
												<View style={styles.ratingContainer}>
													<Ionicons name='star' size={14} color='#FFD700' />
													<Text style={[styles.rating, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
														{stadium.rating} ({stadium.reviews})
													</Text>
												</View>
												<Text style={[styles.price, { color: Colors[colorScheme ?? 'light'].primary[600] }]}>
													${stadium.precio.toLocaleString()}
												</Text>
												<View
													style={[
														styles.availabilityBadge,
														{
															backgroundColor: stadium.disponible ? '#10B981' : '#EF4444',
														},
													]}>
													<Text style={styles.availabilityText}>
														{stadium.disponible ? 'Disponible' : 'No disponible'}
													</Text>
												</View>
											</View>
										</View>
									</TouchableOpacity>
								))}
							</>
						) : (
							// Show selected stadium details
							<>
								{/* Stadium Header */}
								<View style={styles.stadiumHeader}>
									<Text style={[styles.stadiumName, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
										{selectedStadium?.nombre}
									</Text>
									<View style={styles.ratingContainer}>
										<Ionicons name='star' size={16} color='#FFD700' />
										<Text style={[styles.rating, { color: Colors[colorScheme ?? 'light'].borders[400] }]}>
											{selectedStadium?.rating} ({selectedStadium?.reviews} reseñas)
										</Text>
									</View>
								</View>

								{/* Address */}
								<View style={styles.infoSection}>
									<View style={styles.infoRow}>
										<Ionicons name='location' size={18} color={Colors[colorScheme ?? 'light'].primary[500]} />
										<Text style={[styles.infoText, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
											{selectedStadium?.direccion}
										</Text>
									</View>
								</View>

								{/* Phone */}
								<View style={styles.infoSection}>
									<View style={styles.infoRow}>
										<Ionicons name='call' size={18} color={Colors[colorScheme ?? 'light'].primary[500]} />
										<Text style={[styles.infoText, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
											{selectedStadium?.telefono}
										</Text>
									</View>
								</View>

								{/* Price */}
								<View style={styles.infoSection}>
									<View style={styles.infoRow}>
										<Ionicons name='cash' size={18} color={Colors[colorScheme ?? 'light'].primary[500]} />
										<Text style={[styles.priceText, { color: Colors[colorScheme ?? 'light'].primary[600] }]}>
											${selectedStadium?.precio.toLocaleString()} por hora
										</Text>
									</View>
								</View>

								{/* Available Hours */}
								<View style={styles.infoSection}>
									<Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
										Horarios Disponibles
									</Text>
									<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hoursContainer}>
										{selectedStadium?.horarios.map((hour, index) => (
											<View
												key={index}
												style={[
													styles.hourChip,
													{
														backgroundColor: Colors[colorScheme ?? 'light'].primary[100],
														borderColor: Colors[colorScheme ?? 'light'].primary[300],
													},
												]}>
												<Text style={[styles.hourText, { color: Colors[colorScheme ?? 'light'].primary[700] }]}>
													{hour}
												</Text>
											</View>
										))}
									</ScrollView>
								</View>

								{/* Amenities */}
								<View style={styles.infoSection}>
									<Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
										Servicios
									</Text>
									<View style={styles.amenitiesContainer}>
										{selectedStadium?.amenities.map((amenity, index) => (
											<View
												key={index}
												style={[
													styles.amenityChip,
													{
														backgroundColor: Colors[colorScheme ?? 'light'].borders[50],
														borderColor: Colors[colorScheme ?? 'light'].borders[200],
													},
												]}>
												<Ionicons
													name='checkmark-circle'
													size={14}
													color={Colors[colorScheme ?? 'light'].primary[500]}
												/>
												<Text style={[styles.amenityText, { color: Colors[colorScheme ?? 'light'].text[200] }]}>
													{amenity}
												</Text>
											</View>
										))}
									</View>
								</View>

								{/* Availability Status */}
								<View style={styles.infoSection}>
									<View style={styles.infoRow}>
										<Ionicons
											name={selectedStadium?.disponible ? 'checkmark-circle' : 'close-circle'}
											size={18}
											color={selectedStadium?.disponible ? '#10B981' : '#EF4444'}
										/>
										<Text
											style={[
												styles.infoText,
												{
													color: selectedStadium?.disponible ? '#10B981' : '#EF4444',
												},
											]}>
											{selectedStadium?.disponible ? 'Disponible' : 'No disponible'}
										</Text>
									</View>
								</View>

								{/* Action Button */}
								<TouchableOpacity
									style={[
										styles.reserveButton,
										{
											backgroundColor: selectedStadium?.disponible
												? Colors[colorScheme ?? 'light'].primary[500]
												: Colors[colorScheme ?? 'light'].borders[300],
										},
									]}
									onPress={handleReservation}
									disabled={!selectedStadium?.disponible}>
									<Ionicons name='calendar' size={20} color='white' />
									<Text style={styles.reserveButtonText}>
										{selectedStadium?.disponible ? 'Hacer Reserva' : 'No Disponible'}
									</Text>
								</TouchableOpacity>
							</>
						)}
					</ScrollView>

					{/* Close Button */}
					<TouchableOpacity
						style={[styles.closeButton, { backgroundColor: Colors[colorScheme ?? 'light'].borders[100] }]}
						onPress={handleMarkerDeselect}>
						<Ionicons name='close' size={20} color={Colors[colorScheme ?? 'light'].borders[400]} />
					</TouchableOpacity>
				</Animated.View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	page: {
		flex: 1,
		backgroundColor: '#fff',
	},
	map: {
		...StyleSheet.absoluteFillObject,
	},

	// Search Bar Styles
	searchContainer: {
		position: 'absolute',
		top: 50,
		left: 20,
		right: 20,
		zIndex: 1000,
		elevation: 5,
	},
	searchBar: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#fff',
		borderRadius: 25,
		paddingHorizontal: 15,
		paddingVertical: 12,
		borderWidth: 1,
		elevation: 2,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.1,
		shadowRadius: 2,
	},
	searchIcon: {
		marginRight: 10,
	},
	searchInput: {
		flex: 1,
		fontSize: 16,
		fontWeight: '400',
	},

	// Search Results Styles
	searchResults: {
		position: 'absolute',
		top: 120,
		left: 20,
		right: 20,
		maxHeight: 300,
		borderRadius: 15,
		zIndex: 9999,
		elevation: 10,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 8,
	},
	searchResultItem: {
		paddingHorizontal: 15,
		paddingVertical: 12,
		borderBottomWidth: 1,
	},
	searchResultContent: {
		flex: 1,
	},
	searchResultName: {
		fontSize: 16,
		fontWeight: '600',
		marginBottom: 4,
	},
	searchResultAddress: {
		fontSize: 14,
		marginBottom: 6,
	},
	searchResultMeta: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	ratingContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	rating: {
		fontSize: 12,
	},
	price: {
		fontSize: 14,
		fontWeight: '600',
	},
	emptySearch: {
		padding: 20,
		alignItems: 'center',
	},
	emptyText: {
		fontSize: 14,
		fontStyle: 'italic',
	},

	// Custom Marker Styles
	customMarker: {
		width: 32,
		height: 32,
		borderRadius: 16,
		justifyContent: 'center',
		alignItems: 'center',
		elevation: 3,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.25,
		shadowRadius: 4,
	},

	// Card Styles
	card: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: 'white',
		borderTopLeftRadius: 25,
		borderTopRightRadius: 25,
		elevation: 10,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: -4 },
		shadowOpacity: 0.15,
		shadowRadius: 8,
		maxHeight: Dimensions.get('window').height * 0.7,
	},
	cardHandle: {
		width: 40,
		height: 4,
		backgroundColor: '#E0E0E0',
		borderRadius: 2,
		alignSelf: 'center',
		marginTop: 12,
		marginBottom: 8,
	},
	cardContent: {
		flex: 1,
		paddingHorizontal: 20,
		paddingBottom: 20,
	},
	closeButton: {
		position: 'absolute',
		top: 15,
		right: 15,
		width: 32,
		height: 32,
		borderRadius: 16,
		justifyContent: 'center',
		alignItems: 'center',
	},

	// Stadium Info Styles
	stadiumHeader: {
		marginBottom: 20,
	},
	stadiumName: {
		fontSize: 24,
		fontWeight: '700',
		marginBottom: 8,
	},
	infoSection: {
		marginBottom: 16,
	},
	infoRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	infoText: {
		fontSize: 16,
		flex: 1,
	},
	priceText: {
		fontSize: 18,
		fontWeight: '600',
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: '600',
		marginBottom: 12,
	},

	// Hours Styles
	hoursContainer: {
		marginTop: 8,
	},
	hourChip: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 15,
		marginRight: 8,
		borderWidth: 1,
	},
	hourText: {
		fontSize: 14,
		fontWeight: '500',
	},

	// Amenities Styles
	amenitiesContainer: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	amenityChip: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 10,
		paddingVertical: 6,
		borderRadius: 12,
		borderWidth: 1,
		gap: 4,
	},
	amenityText: {
		fontSize: 12,
		fontWeight: '500',
	},

	// Reserve Button Styles
	reserveButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 16,
		borderRadius: 12,
		marginTop: 20,
		gap: 8,
	},
	reserveButtonText: {
		color: 'white',
		fontSize: 16,
		fontWeight: '600',
	},

	// Stadium List Styles
	stadiumListItem: {
		paddingVertical: 16,
		paddingHorizontal: 4,
		borderBottomWidth: 1,
		marginBottom: 8,
	},
	stadiumListContent: {
		flex: 1,
	},
	stadiumListName: {
		fontSize: 18,
		fontWeight: '600',
		marginBottom: 4,
	},
	stadiumListAddress: {
		fontSize: 14,
		marginBottom: 8,
	},
	stadiumListMeta: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		flexWrap: 'wrap',
		gap: 8,
	},
	availabilityBadge: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 12,
	},
	availabilityText: {
		color: 'white',
		fontSize: 10,
		fontWeight: '600',
	},
})
