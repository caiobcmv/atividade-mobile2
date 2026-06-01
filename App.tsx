import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  StatusBar,
  Dimensions,
  Share,
  Alert
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

// Layout dimensions
const { width } = Dimensions.get('window');

// Car TypeScript interface
interface Car {
  id: string;
  brand: 'BMW' | 'Audi' | 'Toyota' | 'Honda';
  name: string;
  price: number;
  description: string;
  image: string;
  likes: number;
  comments: string[];
  specs: {
    year: string;
    engine: string;
    transmission: string;
    power: string;
  };
}

// Initial Mock Data
const INITIAL_CARS_DATA: Car[] = [
  {
    id: '1',
    brand: 'BMW',
    name: 'BMW 320i M Sport',
    price: 320000,
    description: 'Sedã premium que une perfeitamente esportividade, conforto de classe mundial e tecnologia de ponta.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    likes: 124,
    comments: ['Melhor sedã do mercado!', 'O ronco desse motor é sensacional.', 'Sonho de consumo total.'],
    specs: {
      year: '2024',
      engine: '2.0 TwinPower Turbo',
      transmission: 'Automática 8 marchas',
      power: '184 cv'
    }
  },
  {
    id: '2',
    brand: 'BMW',
    name: 'BMW M4 Competition',
    price: 495000,
    description: 'Máquina definitiva de pista homologada para as ruas, entregando performance pura e dinâmica refinada.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800',
    likes: 382,
    comments: ['Que absurdo de carro!', 'Esta cor cinza é maravilhosa.', 'Poder puro nas rodas traseiras.'],
    specs: {
      year: '2023',
      engine: '3.0 Biturbo Flat-Six',
      transmission: 'Automática M Steptronic',
      power: '510 cv'
    }
  },
  {
    id: '3',
    brand: 'Audi',
    name: 'Audi A4 Performance',
    price: 295000,
    description: 'Sofisticação inteligente combinada com a lendária tração quattro para uma condução firme e segura.',
    image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800',
    likes: 98,
    comments: ['Design atemporal.', 'Interior virtual cockpit é outro nível.', 'Super confortável para viagens.'],
    specs: {
      year: '2024',
      engine: '2.0 TFSI S-tronic',
      transmission: 'Dupla Embreagem 7m',
      power: '204 cv'
    }
  },
  {
    id: '4',
    brand: 'Audi',
    name: 'Audi RS e-tron GT',
    price: 500000,
    description: 'Gran Turismo puramente elétrico. O futuro da esportividade premium com aceleração eletrizante.',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
    likes: 412,
    comments: ['Nave espacial!', '0 a 100 em menos de 3.3s, surreal.', 'Lindo demais no asfalto.'],
    specs: {
      year: '2024',
      engine: 'Dois Motores Elétricos',
      transmission: 'Automática 2 marchas',
      power: '646 cv'
    }
  },
  {
    id: '5',
    brand: 'Toyota',
    name: 'Toyota Corolla Altis Hybrid',
    price: 185000,
    description: 'O sedã mais confiável do mundo, agora em versão híbrida para máxima eficiência e suavidade na cidade.',
    image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&q=80&w=800',
    likes: 85,
    comments: ['Inquebrável!', 'Economia absurda de combustível.', 'Melhor custo-benefício do segmento.'],
    specs: {
      year: '2024',
      engine: '1.8 Flex + Híbrido',
      transmission: 'Híbrida Transaxle CVT',
      power: '122 cv'
    }
  },
  {
    id: '6',
    brand: 'Toyota',
    name: 'Toyota Hilux SRX Plus',
    price: 334000,
    description: 'Força bruta e robustez inquestionável para superar qualquer terreno, aliadas a um acabamento refinado.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    likes: 156,
    comments: ['Dona da fazenda!', 'Tanque de guerra moderno.', 'Aguenta qualquer tranco com luxo.'],
    specs: {
      year: '2023',
      engine: '2.8 Turbo Diesel',
      transmission: 'Automática 6 marchas',
      power: '204 cv'
    }
  },
  {
    id: '7',
    brand: 'Honda',
    name: 'Honda Civic Type R',
    price: 430000,
    description: 'O hatch esportivo lendário que detém recordes de pista. Conexão mecânica pura e design agressivo.',
    image: 'https://images.unsplash.com/photo-1605558158382-95993a8e9725?auto=format&fit=crop&q=80&w=800',
    likes: 310,
    comments: ['Verdadeiro clássico japonês!', 'O câmbio manual desse carro é arte.', 'Agressividade perfeita.'],
    specs: {
      year: '2024',
      engine: '2.0 VTEC Turbo',
      transmission: 'Manual de 6 marchas',
      power: '300 cv'
    }
  },
  {
    id: '8',
    brand: 'Honda',
    name: 'Honda HR-V Touring',
    price: 195000,
    description: 'SUV compacto premium recheado de tecnologia de segurança inteligente e aproveitamento interno genial.',
    image: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=800',
    likes: 115,
    comments: ['O carro perfeito para a família.', 'Segurança em primeiro lugar.', 'Muito espaçoso por dentro.'],
    specs: {
      year: '2024',
      engine: '1.5 VTEC Turbo Flex',
      transmission: 'Automática CVT 7m',
      power: '177 cv'
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'about'>('catalog');
  const [cars, setCars] = useState<Car[]>(INITIAL_CARS_DATA);
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(500000);
  
  // Detail Modal States
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [newComment, setNewComment] = useState<string>('');

  // Handle Like Increment
  const handleLike = (id: string) => {
    setCars(prevCars =>
      prevCars.map(car =>
        car.id === id ? { ...car, likes: car.likes + 1 } : car
      )
    );
    // If the modal is currently open with this car, update it as well
    if (selectedCar && selectedCar.id === id) {
      setSelectedCar(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  // Handle Share Simulation
  const handleShare = async (car: Car) => {
    try {
      await Share.share({
        message: `Confira este ${car.name} por R$ ${car.price.toLocaleString('pt-BR')} na CarShop Mobile!\n${car.description}`,
      });
    } catch (error: any) {
      Alert.alert('Erro', 'Não foi possível compartilhar este veículo.');
    }
  };

  // Handle Adding Comments
  const handleAddComment = () => {
    if (!newComment.trim() || !selectedCar) return;

    const updatedComment = newComment.trim();
    setCars(prevCars =>
      prevCars.map(car =>
        car.id === selectedCar.id
          ? { ...car, comments: [...car.comments, updatedComment] }
          : car
      )
    );

    setSelectedCar(prev =>
      prev ? { ...prev, comments: [...prev.comments, updatedComment] } : null
    );
    setNewComment('');
  };

  // Filter Logic
  const filteredCars = cars.filter(car => {
    const matchesBrand = selectedBrand === 'All' || car.brand.toLowerCase() === selectedBrand.toLowerCase();
    const matchesPrice = car.price <= maxPrice;
    return matchesBrand && matchesPrice;
  });

  // Render Single Car Card
  const renderCarCard = ({ item }: { item: Car }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      
      {/* Brand Badge */}
      <View style={styles.badgeContainer}>
        <Text style={styles.brandBadge}>{item.brand}</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardPrice}>
          R$ {item.price.toLocaleString('pt-BR')}
        </Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Social Feed Actions */}
        <View style={styles.socialBar}>
          <TouchableOpacity 
            style={styles.socialButton} 
            onPress={() => handleLike(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.socialIcon}>❤️</Text>
            <Text style={styles.socialText}>{item.likes} curtidas</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.socialButton} 
            onPress={() => setSelectedCar(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.socialIcon}>💬</Text>
            <Text style={styles.socialText}>{item.comments.length} coment.</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.socialButton} 
            onPress={() => handleShare(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.socialIcon}>🔗</Text>
            <Text style={styles.socialText}>Compartilhar</Text>
          </TouchableOpacity>
        </View>

        {/* View Details Button */}
        <TouchableOpacity 
          style={styles.detailsButton} 
          onPress={() => setSelectedCar(item)}
          activeOpacity={0.8}
        >
          <Text style={styles.detailsButtonText}>Visualizar Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121214" />
      
      {/* Premium Header */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>
          <Text style={styles.headerLogoAccent}>🏎️ CAR</Text>SHOP
        </Text>
        <Text style={styles.headerSubtitle}>Concessionária & Feed Social</Text>
      </View>

      {/* Modern Segmented Navigation Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'catalog' && styles.tabButtonActive]}
          onPress={() => setActiveTab('catalog')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, activeTab === 'catalog' && styles.tabTextActive]}>
            🛍️ Catálogo
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'about' && styles.tabButtonActive]}
          onPress={() => setActiveTab('about')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, activeTab === 'about' && styles.tabTextActive]}>
            ℹ️ Sobre a Loja
          </Text>
        </TouchableOpacity>
      </View>

      {/* Catalog View (FlatList) */}
      {activeTab === 'catalog' && (
        <View style={styles.flexOne}>
          {/* Header Filters - Rendered as part of a layout structure */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Refinar Pesquisa</Text>
            
            {/* Picker for Brand Selection */}
            <View style={styles.filterRow}>
              <View style={styles.filterField}>
                <Text style={styles.filterLabel}>Marca do Veículo</Text>
                <View style={styles.pickerWrapper}>
                  <Picker
                    selectedValue={selectedBrand}
                    onValueChange={(itemValue) => setSelectedBrand(itemValue)}
                    dropdownIconColor="#FF6B00"
                    style={styles.picker}
                  >
                    <Picker.Item label="Todas as Marcas" value="All" color="#ffffff" style={styles.pickerItem} />
                    <Picker.Item label="BMW" value="BMW" color="#ffffff" style={styles.pickerItem} />
                    <Picker.Item label="Audi" value="Audi" color="#ffffff" style={styles.pickerItem} />
                    <Picker.Item label="Toyota" value="Toyota" color="#ffffff" style={styles.pickerItem} />
                    <Picker.Item label="Honda" value="Honda" color="#ffffff" style={styles.pickerItem} />
                  </Picker>
                </View>
              </View>
            </View>

            {/* Slider for Price Filter */}
            <View style={styles.sliderContainer}>
              <View style={styles.sliderLabelRow}>
                <Text style={styles.filterLabel}>Preço Máximo</Text>
                <Text style={styles.sliderValue}>
                  R$ {maxPrice.toLocaleString('pt-BR')}
                </Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={50000}
                maximumValue={500000}
                step={5000}
                value={maxPrice}
                onValueChange={(val) => setMaxPrice(val)}
                minimumTrackTintColor="#FF6B00"
                maximumTrackTintColor="#2A2A30"
                thumbTintColor="#FF6B00"
              />
              <View style={styles.sliderRangeLimits}>
                <Text style={styles.limitText}>R$ 50.000</Text>
                <Text style={styles.limitText}>R$ 500.000</Text>
              </View>
            </View>

            {/* Current Filter Toast/Feedback */}
            <View style={styles.activeFiltersRow}>
              <Text style={styles.activeFiltersText}>
                Filtro: <Text style={styles.filterHighlight}>{selectedBrand === 'All' ? 'Todas' : selectedBrand}</Text> até <Text style={styles.filterHighlight}>R$ {maxPrice.toLocaleString('pt-BR')}</Text>
              </Text>
              <Text style={styles.resultCountText}>
                {filteredCars.length} {filteredCars.length === 1 ? 'veículo' : 'veículos'}
              </Text>
            </View>
          </View>

          {/* Catalog FlatList */}
          {filteredCars.length > 0 ? (
            <FlatList
              data={filteredCars}
              renderItem={renderCarCard}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyTitle}>Nenhum carro encontrado</Text>
              <Text style={styles.emptySubtitle}>
                Tente ajustar os filtros de marca ou preço máximo.
              </Text>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={() => {
                  setSelectedBrand('All');
                  setMaxPrice(500000);
                }}
              >
                <Text style={styles.resetButtonText}>Limpar Filtros</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* About View (ScrollView) */}
      {activeTab === 'about' && (
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Cover Banner */}
          <View style={styles.aboutBannerContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200' }} 
              style={styles.aboutBannerImage} 
            />
            <View style={styles.bannerOverlay} />
            <Text style={styles.bannerTitle}>CarShop Premium</Text>
            <Text style={styles.bannerSubtitle}>Acelerando Sonhos desde 2012</Text>
          </View>

          <View style={styles.aboutContent}>
            {/* Long text section - History & Info */}
            <Text style={styles.sectionHeader}>Quem Somos</Text>
            <Text style={styles.aboutParagraph}>
              A <Text style={styles.boldOrange}>CarShop Mobile</Text> nasceu há mais de uma década com um propósito muito claro: redefinir a experiência de compra de automóveis de alta performance e veículos premium no Brasil. Começamos como uma pequena boutique em São Paulo e hoje nos tornamos a maior rede de curadoria automotiva digital do país.
            </Text>
            <Text style={styles.aboutParagraph}>
              Nossa missão transcende a simples venda de automóveis. Nós buscamos conectar apaixonados por motores a verdadeiras obras de arte sobre quatro rodas. Cada veículo do nosso catálogo passa por um rigoroso processo de certificação técnica com mais de 150 itens avaliados, assegurando procedência impecável e estado de conservação extraordinário.
            </Text>

            <Text style={styles.sectionHeader}>Nossa História</Text>
            <Text style={styles.aboutParagraph}>
              Fundada em 2012 pelos irmãos e entusiastas de automobilismo André e Marcos Valente, a CarShop iniciou suas atividades focando exclusivamente em sedãs e superesportivos importados. Em 2018, entendendo a transição tecnológica global, expandimos nosso portfólio para abranger soluções sustentáveis com a introdução de marcas líderes em propulsão híbrida e totalmente elétrica.
            </Text>
            <Text style={styles.aboutParagraph}>
              Em 2026, lançamos este ecossistema mobile integrado com feed de rede social, permitindo que nossa comunidade de clientes e parceiros não apenas compre, mas curta, comente e interaja diretamente sobre as novidades do universo automotivo em tempo real.
            </Text>

            {/* Premium Stat cards */}
            <Text style={styles.sectionHeader}>CarShop em Números</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>14+</Text>
                <Text style={styles.statLabel}>Anos de História</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>5.000+</Text>
                <Text style={styles.statLabel}>Carros Entregues</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Garantia Procedência</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>4.9 ★</Text>
                <Text style={styles.statLabel}>Avaliação Clientes</Text>
              </View>
            </View>

            {/* Address & Contact Cards */}
            <Text style={styles.sectionHeader}>Contato & Localização</Text>
            <View style={styles.contactCard}>
              <Text style={styles.contactTitle}>📍 Showroom Central</Text>
              <Text style={styles.contactText}>Av. Europa, 1500 - Jardim Europa</Text>
              <Text style={styles.contactText}>São Paulo - SP, CEP 01449-001</Text>
            </View>

            <View style={styles.contactCard}>
              <Text style={styles.contactTitle}>📞 Atendimento Exclusivo</Text>
              <Text style={styles.contactText}>Telefone: (11) 4003-8899</Text>
              <Text style={styles.contactText}>WhatsApp: (11) 99999-5566</Text>
              <Text style={styles.contactText}>E-mail: vip@carshopmobile.com.br</Text>
            </View>
            
            <View style={styles.footerSpacing} />
          </View>
        </ScrollView>
      )}

      {/* Dynamic Car Detail Modal */}
      {selectedCar && (
        <Modal
          visible={true}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setSelectedCar(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalHeaderTitle}>Ficha Técnica & Rede Social</Text>
                <TouchableOpacity 
                  style={styles.closeButton} 
                  onPress={() => {
                    setSelectedCar(null);
                    setNewComment('');
                  }}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              {/* Scrollable details view */}
              <ScrollView style={styles.modalScrollView} showsVerticalScrollIndicator={false}>
                <Image source={{ uri: selectedCar.image }} style={styles.modalImage} />
                
                <View style={styles.modalMeta}>
                  <Text style={styles.modalBrand}>{selectedCar.brand}</Text>
                  <Text style={styles.modalName}>{selectedCar.name}</Text>
                  <Text style={styles.modalPrice}>
                    R$ {selectedCar.price.toLocaleString('pt-BR')}
                  </Text>
                  <Text style={styles.modalDescription}>{selectedCar.description}</Text>
                </View>

                {/* Technical Specifications Grid */}
                <View style={styles.specSection}>
                  <Text style={styles.specTitle}>Especificações Técnicas</Text>
                  <View style={styles.specsGrid}>
                    <View style={styles.specGridItem}>
                      <Text style={styles.specItemLabel}>Ano Modelo</Text>
                      <Text style={styles.specItemValue}>{selectedCar.specs.year}</Text>
                    </View>
                    <View style={styles.specGridItem}>
                      <Text style={styles.specItemLabel}>Motorização</Text>
                      <Text style={styles.specItemValue}>{selectedCar.specs.engine}</Text>
                    </View>
                    <View style={styles.specGridItem}>
                      <Text style={styles.specItemLabel}>Câmbio</Text>
                      <Text style={styles.specItemValue}>{selectedCar.specs.transmission}</Text>
                    </View>
                    <View style={styles.specGridItem}>
                      <Text style={styles.specItemLabel}>Potência</Text>
                      <Text style={styles.specItemValue}>{selectedCar.specs.power}</Text>
                    </View>
                  </View>
                </View>

                {/* Social Component: Comments and Likes */}
                <View style={styles.commentSection}>
                  <View style={styles.commentHeaderRow}>
                    <Text style={styles.specTitle}>Interações e Comentários</Text>
                    <TouchableOpacity 
                      style={styles.modalLikeBtn}
                      onPress={() => handleLike(selectedCar.id)}
                    >
                      <Text style={styles.modalLikeBtnText}>❤️ {selectedCar.likes}</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Comments List */}
                  {selectedCar.comments.length > 0 ? (
                    selectedCar.comments.map((comment, index) => (
                      <View key={index} style={styles.commentBubble}>
                        <View style={styles.commentUserRow}>
                          <Text style={styles.commentUser}>@user_{100 + index}</Text>
                          <Text style={styles.commentTime}>agora mesmo</Text>
                        </View>
                        <Text style={styles.commentText}>{comment}</Text>
                      </View>
                    ))
                  ) : (
                    <Text style={styles.noCommentsText}>Nenhum comentário ainda. Seja o primeiro!</Text>
                  )}

                  {/* Add New Comment Box */}
                  <View style={styles.addCommentContainer}>
                    <TextInput
                      style={styles.commentInput}
                      placeholder="Adicione um comentário..."
                      placeholderTextColor="#686872"
                      value={newComment}
                      onChangeText={setNewComment}
                      multiline
                    />
                    <TouchableOpacity 
                      style={[styles.postCommentButton, !newComment.trim() && styles.postCommentButtonDisabled]}
                      onPress={handleAddComment}
                      disabled={!newComment.trim()}
                    >
                      <Text style={styles.postCommentButtonText}>Enviar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.footerSpacing} />
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}

    </SafeAreaView>
  );
}

// Styling definitions
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  flexOne: {
    flex: 1,
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F23',
    alignItems: 'center',
  },
  headerLogo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 2,
  },
  headerLogoAccent: {
    color: '#FF6B00',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8F8F9B',
    marginTop: 4,
    fontWeight: '500',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1F1F23',
    padding: 6,
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  tabButtonActive: {
    backgroundColor: '#121214',
    borderWidth: 1,
    borderColor: '#FF6B00',
  },
  tabText: {
    color: '#8F8F9B',
    fontWeight: '600',
    fontSize: 14,
  },
  tabTextActive: {
    color: '#FF6B00',
  },
  filterSection: {
    backgroundColor: '#1F1F23',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 10,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2A2A30',
  },
  filterSectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  filterField: {
    flex: 1,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8F8F9B',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  pickerWrapper: {
    backgroundColor: '#121214',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2A2A30',
    overflow: 'hidden',
  },
  picker: {
    color: '#ffffff',
    height: 50,
  },
  pickerItem: {
    fontSize: 15,
    backgroundColor: '#1F1F23',
  },
  sliderContainer: {
    marginBottom: 14,
  },
  sliderLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sliderValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF6B00',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderRangeLimits: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -4,
  },
  limitText: {
    fontSize: 10,
    color: '#686872',
  },
  activeFiltersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#2A2A30',
  },
  activeFiltersText: {
    fontSize: 12,
    color: '#8F8F9B',
  },
  filterHighlight: {
    color: '#ffffff',
    fontWeight: '600',
  },
  resultCountText: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#1F1F23',
    borderRadius: 14,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2A2A30',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  badgeContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255, 107, 0, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  brandBadge: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF6B00',
    marginVertical: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#8F8F9B',
    lineHeight: 18,
    marginBottom: 12,
  },
  socialBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#2A2A30',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A30',
    marginBottom: 14,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  socialIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  socialText: {
    fontSize: 12,
    color: '#8F8F9B',
    fontWeight: '500',
  },
  detailsButton: {
    backgroundColor: '#FF6B00',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  detailsButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8F8F9B',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  resetButton: {
    backgroundColor: '#2A2A30',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF6B00',
  },
  resetButtonText: {
    color: '#FF6B00',
    fontWeight: '700',
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  aboutBannerContainer: {
    height: 200,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aboutBannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(18, 18, 20, 0.75)',
  },
  bannerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 1.5,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: '#FF6B00',
    marginTop: 6,
    fontWeight: '600',
  },
  aboutContent: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 18,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B00',
    paddingLeft: 8,
  },
  aboutParagraph: {
    fontSize: 14,
    color: '#8F8F9B',
    lineHeight: 22,
    marginBottom: 14,
    textAlign: 'justify',
  },
  boldOrange: {
    color: '#FF6B00',
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#1F1F23',
    borderWidth: 1,
    borderColor: '#2A2A30',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF6B00',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#8F8F9B',
    fontWeight: '600',
    textAlign: 'center',
  },
  contactCard: {
    backgroundColor: '#1F1F23',
    borderWidth: 1,
    borderColor: '#2A2A30',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 13,
    color: '#8F8F9B',
    lineHeight: 18,
    marginBottom: 4,
  },
  footerSpacing: {
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#121214',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '90%',
    borderWidth: 1,
    borderColor: '#1F1F23',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F23',
  },
  modalHeaderTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1F1F23',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#8F8F9B',
    fontSize: 14,
    fontWeight: '700',
  },
  modalScrollView: {
    flex: 1,
  },
  modalImage: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  modalMeta: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F23',
  },
  modalBrand: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FF6B00',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  modalName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 6,
  },
  modalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF6B00',
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 14,
    color: '#8F8F9B',
    lineHeight: 22,
  },
  specSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F23',
  },
  specTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 12,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  specGridItem: {
    width: '48%',
    backgroundColor: '#1F1F23',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A2A30',
  },
  specItemLabel: {
    fontSize: 11,
    color: '#686872',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  specItemValue: {
    fontSize: 13,
    color: '#ffffff',
    fontWeight: '700',
  },
  commentSection: {
    padding: 20,
  },
  commentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalLikeBtn: {
    backgroundColor: '#1F1F23',
    borderWidth: 1,
    borderColor: '#FF6B00',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  modalLikeBtnText: {
    color: '#FF6B00',
    fontSize: 12,
    fontWeight: '700',
  },
  commentBubble: {
    backgroundColor: '#1F1F23',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A2A30',
  },
  commentUserRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  commentUser: {
    color: '#FF6B00',
    fontSize: 12,
    fontWeight: '700',
  },
  commentTime: {
    color: '#686872',
    fontSize: 10,
  },
  commentText: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 18,
  },
  noCommentsText: {
    color: '#686872',
    fontStyle: 'italic',
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 14,
  },
  addCommentContainer: {
    flexDirection: 'row',
    marginTop: 12,
    alignItems: 'center',
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#1F1F23',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#ffffff',
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#2A2A30',
    maxHeight: 80,
  },
  postCommentButton: {
    marginLeft: 10,
    backgroundColor: '#FF6B00',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: '100%',
    justifyContent: 'center',
  },
  postCommentButtonDisabled: {
    backgroundColor: '#2A2A30',
  },
  postCommentButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
});
