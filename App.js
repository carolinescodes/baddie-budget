import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Image, ScrollView, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedBaddie, setSelectedBaddie] = useState(null);
  const [baddieName, setBaddieName] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showIncomeInput, setShowIncomeInput] = useState(false);
  const [allowanceAmount, setAllowanceAmount] = useState('');
  const [jobAmount, setJobAmount] = useState('');
  const [selectedBudgetItems, setSelectedBudgetItems] = useState([]);
  const [spendingAmount, setSpendingAmount] = useState('');
  const [savingsAmount, setSavingsAmount] = useState('');
  const [budgetAllocations, setBudgetAllocations] = useState({});
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [actualSpending, setActualSpending] = useState({});
  const [showLogPurchase, setShowLogPurchase] = useState(false);
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [purchaseCategory, setPurchaseCategory] = useState('');
  const [purchaseDescription, setPurchaseDescription] = useState('');
  const [editingIncome, setEditingIncome] = useState(false);
  const [editingSpending, setEditingSpending] = useState(false);
  const [editingSavings, setEditingSavings] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [speechBubble, setSpeechBubble] = useState({ show: false, message: '', timeout: null });
  
  // Define the available baddie images
  const baddieOptions = [
    {
      id: 'baddie1',
      image: require('./assets/baddie1.png'),
    },
    {
      id: 'baddie2', 
      image: require('./assets/baddie2.png'),
    },
    {
      id: 'baddie3',
      image: require('./assets/baddie3.png'),
    },
    {
      id: 'baddie4',
      image: require('./assets/baddie4.png'),
    },
    {
      id: 'baddie5',
      image: require('./assets/baddie5.png'),
    },
    {
      id: 'baddie6',
      image: require('./assets/baddie6.png'),
    },
  ];

  // Quiz questions for getting to know the user
  const quizQuestions = [
    {
      id: 'income',
      question: "Where do you get your money? 💰",
      subtitle: "We'll help you budget accordingly!",
      options: [
        { value: 'baddie', label: 'Baddie (I work for it) 💪' },
        { value: 'daddy', label: 'Daddy (parents/family) 👨‍👩‍👧' },
        { value: 'both', label: 'Little bit of both ✨' }
      ]
    },
    {
      id: 'incomeStream',
      question: "Do you currently have an income stream? 💸",
      subtitle: "Let's get specific about your money flow!",
      options: [
        { value: 'allowance', label: 'Allowance 💝' },
        { value: 'job', label: 'Job 💼' },
        { value: 'both', label: 'Both 🔥' },
        { value: 'neither', label: 'Neither 😅' }
      ]
    },
    {
      id: 'spending',
      question: "What's your biggest weakness? 😅",
      subtitle: "No judgment, we've all been there!",
      options: [
        { value: 'clothes', label: 'Clothes & fashion 👗' },
        { value: 'food', label: 'Food & dining out 🍕' },
        { value: 'beauty', label: 'Beauty & skincare 💄' },
        { value: 'nightsout', label: 'Nights out drinking 🍸' },
        { value: 'entertainment', label: 'Entertainment & events 🎉' },
        { value: 'tech', label: 'Tech & gadgets 📱' },
        { value: 'other', label: 'Something else 🤷‍♀️' }
      ]
    },
    {
      id: 'goals',
      question: "What's your dream goal? ✨",
      subtitle: "Let's make it happen together!",
      options: [
        { value: 'emergency', label: 'Build an emergency fund 🛡️' },
        { value: 'travel', label: 'Save for travel/vacation 🌎' },
        { value: 'shopping', label: 'Save for a big purchase 🛍️' },
        { value: 'education', label: 'Education/college funds 🎓' },
        { value: 'independence', label: 'Financial independence 👑' },
        { value: 'other', label: 'Other goals 🌟' }
      ]
    }
  ];

  // Budget categories for users to select from
  const budgetCategories = [
    { id: 'rent', label: 'Rent/Housing 🏠', essential: true },
    { id: 'food', label: 'Food & Groceries 🍕', essential: true },
    { id: 'phone', label: 'Phone Bill 📱', essential: true },
    { id: 'transportation', label: 'Transportation 🚗', essential: true },
    { id: 'utilities', label: 'Utilities (Electric, Water) ⚡', essential: true },
    { id: 'internet', label: 'Internet/WiFi 📶', essential: true },
    { id: 'insurance', label: 'Insurance 🛡️', essential: true },
    { id: 'entertainment', label: 'Entertainment & Streaming 🎬', essential: false },
    { id: 'dining', label: 'Dining Out 🍽️', essential: false },
    { id: 'nightlife', label: 'Nightlife & Drinks 🍸', essential: false },
    { id: 'fitness', label: 'Gym & Fitness 💪', essential: false },
    { id: 'subscriptions', label: 'Subscriptions & Apps 📲', essential: false },
    { id: 'shopping', label: 'Shopping 🛍️', essential: false },
    { id: 'beauty', label: 'Beauty & Self-Care 💅', essential: false },
    { id: 'travel', label: 'Travel & Vacations ✈️', essential: false },
    { id: 'savings', label: 'Savings & Emergency Fund 💰', essential: false },
    { id: 'education', label: 'Education & Books 📚', essential: false },
    { id: 'gifts', label: 'Gifts & Special Occasions 🎁', essential: false },
    { id: 'health', label: 'Healthcare & Medications 🩺', essential: false },
    { id: 'pets', label: 'Pet Care 🐕', essential: false },
    { id: 'debt', label: 'Debt Payments 💳', essential: false },
    { id: 'other', label: 'Other Expenses ✨', essential: false }
  ];
  
  const renderBaddie = (screenType = 'default') => {
    const containerStyle = screenType === 'quiz' 
      ? [styles.baddieContainer, { alignSelf: 'center', width: '100%', marginLeft: 0, marginRight: 0 }]
      : styles.baddieContainer;
      
    const imageStyle = screenType === 'quiz'
      ? [styles.baddieImage, { marginLeft: 0 }] // Even more centered
      : styles.baddieImage;
      
    return (
      <View style={containerStyle}>
        {selectedBaddie ? (
          <View style={[styles.fullBodyBaddie, screenType === 'quiz' && { alignSelf: 'center' }]}>
            <View style={styles.baddieImageContainer}>
              <Image 
                source={selectedBaddie.image} 
                style={imageStyle}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.baddieNameText}>{baddieName || 'Your Baddie'}</Text>
          </View>
        ) : (
          <View style={styles.placeholderBaddie}>
            <Text style={styles.placeholderText}>?</Text>
            <Text style={styles.placeholderSubtext}>Choose your baddie!</Text>
          </View>
        )}
        <Text style={styles.baddieLabel}>Your Baddie ✨</Text>
      </View>
    );
  };

  // Load all app data from storage on app start
  useEffect(() => {
    const loadAllData = async () => {
      try {
        // Load income data
        const savedAllowance = await AsyncStorage.getItem('allowanceAmount');
        const savedJob = await AsyncStorage.getItem('jobAmount');
        if (savedAllowance !== null) {
          setAllowanceAmount(savedAllowance);
          console.log('Loaded allowance amount:', savedAllowance);
        }
        if (savedJob !== null) {
          setJobAmount(savedJob);
          console.log('Loaded job amount:', savedJob);
        }

        // Load baddie data
        const savedBaddie = await AsyncStorage.getItem('selectedBaddie');
        const savedBaddieName = await AsyncStorage.getItem('baddieName');
        if (savedBaddie !== null) {
          const baddieData = JSON.parse(savedBaddie);
          setSelectedBaddie(baddieData);
          console.log('Loaded baddie:', baddieData);
        }
        if (savedBaddieName !== null) {
          setBaddieName(savedBaddieName);
          console.log('Loaded baddie name:', savedBaddieName);
        }

        // Load account balances
        const savedSpending = await AsyncStorage.getItem('spendingAmount');
        const savedSavings = await AsyncStorage.getItem('savingsAmount');
        if (savedSpending !== null) {
          setSpendingAmount(savedSpending);
          console.log('Loaded spending amount:', savedSpending);
        }
        if (savedSavings !== null) {
          setSavingsAmount(savedSavings);
          console.log('Loaded savings amount:', savedSavings);
        }

        // Load budget data
        const savedBudgetItems = await AsyncStorage.getItem('selectedBudgetItems');
        const savedBudgetAllocations = await AsyncStorage.getItem('budgetAllocations');
        if (savedBudgetItems !== null) {
          setSelectedBudgetItems(JSON.parse(savedBudgetItems));
          console.log('Loaded budget items:', JSON.parse(savedBudgetItems));
        }
        if (savedBudgetAllocations !== null) {
          setBudgetAllocations(JSON.parse(savedBudgetAllocations));
          console.log('Loaded budget allocations:', JSON.parse(savedBudgetAllocations));
        }

        // Load purchase history
        const savedActualSpending = await AsyncStorage.getItem('actualSpending');
        if (savedActualSpending !== null) {
          setActualSpending(JSON.parse(savedActualSpending));
          console.log('Loaded actual spending:', JSON.parse(savedActualSpending));
        }

        // Load quiz answers and current screen
        const savedQuizAnswers = await AsyncStorage.getItem('quizAnswers');
        const savedCurrentScreen = await AsyncStorage.getItem('currentScreen');
        if (savedQuizAnswers !== null) {
          setQuizAnswers(JSON.parse(savedQuizAnswers));
          console.log('Loaded quiz answers:', JSON.parse(savedQuizAnswers));
        }
        if (savedCurrentScreen !== null) {
          setCurrentScreen(savedCurrentScreen);
          console.log('Loaded current screen:', savedCurrentScreen);
        }

      } catch (error) {
        console.error('Error loading app data:', error);
      }
    };
    loadAllData();
  }, []);

  // Save allowance amount to storage
  const saveAllowanceAmount = async (amount) => {
    try {
      await AsyncStorage.setItem('allowanceAmount', amount.toString());
      console.log('Saved allowance amount:', amount);
    } catch (error) {
      console.error('Error saving allowance amount:', error);
    }
  };

  // Save job amount to storage
  const saveJobAmount = async (amount) => {
    try {
      await AsyncStorage.setItem('jobAmount', amount.toString());
      console.log('Saved job amount:', amount);
    } catch (error) {
      console.error('Error saving job amount:', error);
    }
  };

  // Save baddie selection
  const saveBaddie = async (baddie) => {
    try {
      await AsyncStorage.setItem('selectedBaddie', JSON.stringify(baddie));
      console.log('Saved baddie:', baddie);
    } catch (error) {
      console.error('Error saving baddie:', error);
    }
  };

  // Save baddie name
  const saveBaddieName = async (name) => {
    try {
      await AsyncStorage.setItem('baddieName', name);
      console.log('Saved baddie name:', name);
    } catch (error) {
      console.error('Error saving baddie name:', error);
    }
  };

  // Save spending amount
  const saveSpendingAmount = async (amount) => {
    try {
      await AsyncStorage.setItem('spendingAmount', amount.toString());
      console.log('Saved spending amount:', amount);
    } catch (error) {
      console.error('Error saving spending amount:', error);
    }
  };

  // Save savings amount
  const saveSavingsAmount = async (amount) => {
    try {
      await AsyncStorage.setItem('savingsAmount', amount.toString());
      console.log('Saved savings amount:', amount);
    } catch (error) {
      console.error('Error saving savings amount:', error);
    }
  };

  // Save budget items
  const saveBudgetItems = async (items) => {
    try {
      await AsyncStorage.setItem('selectedBudgetItems', JSON.stringify(items));
      console.log('Saved budget items:', items);
    } catch (error) {
      console.error('Error saving budget items:', error);
    }
  };

  // Save budget allocations
  const saveBudgetAllocations = async (allocations) => {
    try {
      await AsyncStorage.setItem('budgetAllocations', JSON.stringify(allocations));
      console.log('Saved budget allocations:', allocations);
    } catch (error) {
      console.error('Error saving budget allocations:', error);
    }
  };

  // Save actual spending
  const saveActualSpending = async (spending) => {
    try {
      await AsyncStorage.setItem('actualSpending', JSON.stringify(spending));
      console.log('Saved actual spending:', spending);
    } catch (error) {
      console.error('Error saving actual spending:', error);
    }
  };

  // Save quiz answers
  const saveQuizAnswers = async (answers) => {
    try {
      await AsyncStorage.setItem('quizAnswers', JSON.stringify(answers));
      console.log('Saved quiz answers:', answers);
    } catch (error) {
      console.error('Error saving quiz answers:', error);
    }
  };

  // Helper function to change screen and save it
  const changeScreen = (screen) => {
    setCurrentScreen(screen);
    saveCurrentScreen(screen);
  };

  // Save current screen
  const saveCurrentScreen = async (screen) => {
    try {
      await AsyncStorage.setItem('currentScreen', screen);
      console.log('Saved current screen:', screen);
    } catch (error) {
      console.error('Error saving current screen:', error);
    }
  };

  if (currentScreen === 'welcome') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.content}>
          <Text style={styles.title}>💅✨ Baddie Budget ✨💅</Text>
          <Text style={styles.subtitle}>Your money, your rules</Text>
          <Text style={styles.description}>
            Track your spending, save for your goals, and build your financial confidence - no bank account required!
          </Text>
          
          <TouchableOpacity 
            style={styles.createButton}
            onPress={() => changeScreen('name')}
          >
            <Text style={styles.buttonText}>Create My Baddie 💖</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'name') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.content}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setCurrentScreen('welcome')}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          <Text style={styles.quizTitle}>What's your baddie's name? 💅</Text>
          <Text style={styles.quizSubtitle}>Give your baddie a fabulous name!</Text>
          
          <View style={styles.nameInputContainer}>
            <TextInput
              style={styles.nameInput}
              placeholder="Enter baddie name..."
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={baddieName}
              onChangeText={(name) => {
                setBaddieName(name);
                saveBaddieName(name);
              }}
              maxLength={20}
            />
          </View>
          
          {baddieName.length > 0 && (
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={() => changeScreen('quiz')}
            >
              <Text style={styles.buttonText}>Choose Baddie Look 💖</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'getToKnow') {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;
    
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={[styles.content, { minWidth: '100%', maxWidth: '100%' }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => {
              if (currentQuestionIndex > 0) {
                setCurrentQuestionIndex(currentQuestionIndex - 1);
              } else {
                setCurrentScreen('quiz');
              }
            }}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          {renderBaddie('quiz')}
          
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              {currentQuestionIndex + 1} of {quizQuestions.length}
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }
                ]} 
              />
            </View>
          </View>
          
          <Text style={styles.quizTitle}>{currentQuestion.question}</Text>
          <Text style={styles.quizSubtitle}>{currentQuestion.subtitle}</Text>
          
          <ScrollView style={[styles.optionsScrollView, { width: '100%' }]} showsVerticalScrollIndicator={false}>
            <View style={[styles.optionsContainer, { width: '100%' }]}>
              {currentQuestion.options.map((option, index) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.quizOption,
                    quizAnswers[currentQuestion.id] === option.value && styles.selectedQuizOption
                  ]}
                  onPress={() => {
                    const newAnswers = { ...quizAnswers, [currentQuestion.id]: option.value };
                    setQuizAnswers(newAnswers);
                    saveQuizAnswers(newAnswers);
                    
                    // Show income input if they selected allowance, job, or both
                    if (currentQuestion.id === 'incomeStream' && ['allowance', 'job', 'both'].includes(option.value)) {
                      setShowIncomeInput(true);
                    } else {
                      setShowIncomeInput(false);
                    }
                  }}
                >
                  <Text style={styles.quizOptionText}>{option.label}</Text>
                  {quizAnswers[currentQuestion.id] === option.value && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          
          {showIncomeInput && (
            <View style={styles.incomeInputContainer}>
              {(quizAnswers.incomeStream === 'allowance' || quizAnswers.incomeStream === 'both') && (
                <View style={styles.inputGroup}>
                  <Text style={styles.incomeInputLabel}>Allowance per month? 💝</Text>
                  <TextInput
                    style={styles.incomeInput}
                    placeholder="Enter allowance amount..."
                    placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    value={allowanceAmount}
                    onChangeText={(value) => {
                      setAllowanceAmount(value);
                      saveAllowanceAmount(value);
                    }}
                    keyboardType="number-pad"
                    returnKeyType="done"
                    maxLength={6}
                  />
                </View>
              )}
              
              {(quizAnswers.incomeStream === 'job' || quizAnswers.incomeStream === 'both') && (
                <View style={styles.inputGroup}>
                  <Text style={styles.incomeInputLabel}>Job income per month? 💼</Text>
                  <TextInput
                    style={styles.incomeInput}
                    placeholder="Enter job income..."
                    placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    value={jobAmount}
                    onChangeText={(value) => {
                      setJobAmount(value);
                      saveJobAmount(value);
                    }}
                    keyboardType="number-pad"
                    returnKeyType="done"
                    maxLength={6}
                  />
                </View>
              )}
            </View>
          )}
          
          {quizAnswers[currentQuestion.id] && (!showIncomeInput || 
            (quizAnswers.incomeStream === 'allowance' && allowanceAmount.length > 0) ||
            (quizAnswers.incomeStream === 'job' && jobAmount.length > 0) ||
            (quizAnswers.incomeStream === 'both' && allowanceAmount.length > 0 && jobAmount.length > 0) ||
            quizAnswers.incomeStream === 'neither') && (
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={() => {
                // Save income amounts if applicable
                const finalAnswers = { ...quizAnswers };
                if (showIncomeInput) {
                  if (allowanceAmount) finalAnswers.allowanceAmount = allowanceAmount;
                  if (jobAmount) finalAnswers.jobAmount = jobAmount;
                }
                
                console.log('Quiz submission:', { allowanceAmount, jobAmount, finalAnswers });
                
                if (isLastQuestion) {
                  console.log('Quiz completed!', finalAnswers);
                  // Don't reset the income amounts here - keep them for dashboard
                  setCurrentScreen('budgetBuilder');
                } else {
                  setCurrentQuestionIndex(currentQuestionIndex + 1);
                  setShowIncomeInput(false);
                  // Don't reset income amounts - we want to keep them saved
                  // if (currentQuestionIndex < quizQuestions.length - 1) {
                  //   console.log('Resetting income amounts for next question');
                  //   setAllowanceAmount('');
                  //   setJobAmount('');
                  // }
                }
              }}
            >
              <Text style={styles.buttonText}>
                {isLastQuestion ? 'Finish Quiz! 🎉' : 'Next Question 💖'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'budgetBuilder') {
    const essentialItems = budgetCategories.filter(item => item.essential);
    const lifestyleItems = budgetCategories.filter(item => !item.essential);
    
    const toggleBudgetItem = (itemId) => {
      let newItems;
      if (selectedBudgetItems.includes(itemId)) {
        newItems = selectedBudgetItems.filter(id => id !== itemId);
      } else {
        newItems = [...selectedBudgetItems, itemId];
      }
      setSelectedBudgetItems(newItems);
      saveBudgetItems(newItems);
    };
    
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={[styles.content, { minWidth: '100%', maxWidth: '100%' }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setCurrentScreen('getToKnow')}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          {renderBaddie('quiz')}
          
          <Text style={styles.quizTitle}>Build Your Baddie's Budget! 💰</Text>
          <Text style={styles.quizSubtitle}>Select the items you need to factor into your budget</Text>
          
          <ScrollView style={[styles.optionsScrollView, { width: '100%' }]} showsVerticalScrollIndicator={false}>
            <View style={[styles.budgetCategoriesContainer, { width: '100%' }]}>
              
              <Text style={styles.categoryHeader}>Essential Expenses 🏠</Text>
              <Text style={styles.categorySubtext}>The basics you can't live without</Text>
              
              {essentialItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.budgetItem,
                    selectedBudgetItems.includes(item.id) && styles.selectedBudgetItem
                  ]}
                  onPress={() => toggleBudgetItem(item.id)}
                >
                  <Text style={styles.budgetItemText}>{item.label}</Text>
                  <View style={styles.checkbox}>
                    {selectedBudgetItems.includes(item.id) && (
                      <Text style={styles.checkboxCheck}>✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
              
              <Text style={[styles.categoryHeader, { marginTop: 30 }]}>Lifestyle & Fun 🎉</Text>
              <Text style={styles.categorySubtext}>The extras that make life enjoyable</Text>
              
              {lifestyleItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.budgetItem,
                    selectedBudgetItems.includes(item.id) && styles.selectedBudgetItem
                  ]}
                  onPress={() => toggleBudgetItem(item.id)}
                >
                  <Text style={styles.budgetItemText}>{item.label}</Text>
                  <View style={styles.checkbox}>
                    {selectedBudgetItems.includes(item.id) && (
                      <Text style={styles.checkboxCheck}>✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          
          {selectedBudgetItems.length > 0 && (
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={() => {
                console.log('Selected budget items:', selectedBudgetItems);
                console.log('Current income state before going to account balances:', { allowanceAmount, jobAmount });
                setCurrentScreen('accountBalances');
              }}
            >
              <Text style={styles.buttonText}>Continue to Budget Setup 🎯</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'accountBalances') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.content}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setCurrentScreen('budgetBuilder')}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          {renderBaddie('quiz')}
          
          <Text style={styles.quizTitle}>Let's see your current money situation! 💰</Text>
          <Text style={styles.quizSubtitle}>This helps us create the perfect budget for you</Text>
          
          <View style={styles.accountBalanceContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.incomeInputLabel}>How much do you have in your spending account? 💳</Text>
              <Text style={styles.inputSubtext}>This is your checking account or money you use for daily expenses</Text>
              <TextInput
                style={styles.incomeInput}
                placeholder="Enter spending amount..."
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={spendingAmount}
                onChangeText={(amount) => {
                  setSpendingAmount(amount);
                  saveSpendingAmount(amount);
                }}
                keyboardType="number-pad"
                returnKeyType="done"
                maxLength={8}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.incomeInputLabel}>How much do you have in savings? 💎</Text>
              <Text style={styles.inputSubtext}>Money you're saving for goals or emergencies</Text>
              <TextInput
                style={styles.incomeInput}
                placeholder="Enter savings amount..."
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={savingsAmount}
                onChangeText={(amount) => {
                  setSavingsAmount(amount);
                  saveSavingsAmount(amount);
                }}
                keyboardType="number-pad"
                returnKeyType="done"
                maxLength={8}
              />
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={() => {
              console.log('Account balances:', { spending: spendingAmount, savings: savingsAmount });
              console.log('Full state before dashboard:', { allowanceAmount, jobAmount, spendingAmount, savingsAmount, selectedBudgetItems });
              setCurrentScreen('dashboard');
              saveCurrentScreen('dashboard');
            }}
          >
            <Text style={styles.buttonText}>Complete Setup 🎉</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'dashboard') {
    // Calculate monthly income from state variables
    const totalIncome = (parseFloat(allowanceAmount) || 0) + (parseFloat(jobAmount) || 0);
    console.log('Dashboard income calculation:', { allowanceAmount, jobAmount, totalIncome, spendingAmount, savingsAmount });
    const totalSpending = parseFloat(spendingAmount) || 0;
    const totalSavings = parseFloat(savingsAmount) || 0;

    // Calculate budget allocations and actual spending
    const totalBudgetAllocated = Object.values(budgetAllocations).reduce((sum, amount) => sum + (parseFloat(amount) || 0), 0);
    const totalActualSpent = Object.values(actualSpending).reduce((sum, amount) => sum + (parseFloat(amount) || 0), 0);
    const remainingBudget = totalIncome - totalBudgetAllocated;
    const projectedSavings = totalIncome - totalBudgetAllocated;

    // Get user's selected categories with allocations
    const userCategories = budgetCategories.filter(cat => selectedBudgetItems.includes(cat.id));

    // Function to show speech bubble
    const showSpeechBubble = (message) => {
      console.log('Showing speech bubble:', message);
      // Clear any existing timeout
      if (speechBubble.timeout) {
        clearTimeout(speechBubble.timeout);
      }
      
      // Show the new message immediately
      setSpeechBubble({ show: true, message, timeout: null });
      
      // Hide after 5 seconds
      const timeout = setTimeout(() => {
        setSpeechBubble(prev => ({ ...prev, show: false }));
      }, 5000);
      
      // Update state with the new timeout
      setSpeechBubble(prev => ({ ...prev, timeout }));
    };

    const handleBudgetChange = (categoryId, amount) => {
      const oldAmount = parseFloat(budgetAllocations[categoryId]) || 0;
      const newAmount = parseFloat(amount) || 0;
      
      const newAllocations = {
        ...budgetAllocations,
        [categoryId]: amount
      };
      setBudgetAllocations(newAllocations);
      saveBudgetAllocations(newAllocations);
      
      // Show speech bubble if increasing budget
      if (newAmount > oldAmount && newAmount > 0) {
        showSpeechBubble("Yasss Baddie! 💅");
      }
    };

    const logPurchase = () => {
      if (purchaseAmount && purchaseCategory) {
        const amount = parseFloat(purchaseAmount);
        const newActualSpending = {
          ...actualSpending,
          [purchaseCategory]: (parseFloat(actualSpending[purchaseCategory]) || 0) + amount
        };
        setActualSpending(newActualSpending);
        saveActualSpending(newActualSpending);
        
        // Update spending account
        const newSpendingAmount = totalSpending - amount;
        setSpendingAmount(newSpendingAmount.toString());
        saveSpendingAmount(newSpendingAmount.toString());
        
        // Find the category to check if it's essential
        const category = budgetCategories.find(cat => cat.id === purchaseCategory);
        
        // Show appropriate speech bubble
        if (category?.essential) {
          showSpeechBubble("Pay Those Bills! 💳");
        } else {
          showSpeechBubble("You naughty girl! 😈");
        }
        
        // Reset form
        setPurchaseAmount('');
        setPurchaseCategory('');
        setPurchaseDescription('');
        setShowLogPurchase(false);
      }
    };

    const addCustomCategory = () => {
      if (newCategoryName.trim()) {
        const newCategory = {
          id: `custom_${Date.now()}`,
          label: `${newCategoryName.trim()} ✨`,
          essential: false
        };
        budgetCategories.push(newCategory);
        setSelectedBudgetItems(prev => [...prev, newCategory.id]);
        setNewCategoryName('');
        setShowAddCategory(false);
      }
    };

    const deleteCategory = (categoryId) => {
      // Remove from selected budget items
      setSelectedBudgetItems(prev => prev.filter(id => id !== categoryId));
      
      // Remove budget allocation for this category
      const newAllocations = { ...budgetAllocations };
      delete newAllocations[categoryId];
      setBudgetAllocations(newAllocations);
      saveBudgetAllocations(newAllocations);
      
      // Remove actual spending for this category
      const newSpending = { ...actualSpending };
      delete newSpending[categoryId];
      setActualSpending(newSpending);
      saveActualSpending(newSpending);
      
      // Remove from budgetCategories array if it's a custom category
      const categoryIndex = budgetCategories.findIndex(cat => cat.id === categoryId);
      if (categoryIndex !== -1 && categoryId.startsWith('custom_')) {
        budgetCategories.splice(categoryIndex, 1);
      }
      
      // Close the confirmation modal
      setCategoryToDelete(null);
    };

    const confirmDelete = (categoryId) => {
      setCategoryToDelete(categoryId);
    };

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        
        <ScrollView style={styles.dashboardScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.dashboardContent}>
            
            {/* Speech Bubble */}
            {speechBubble.show && (
              <View style={styles.speechBubble}>
                <Text style={styles.speechBubbleText}>
                  {speechBubble.message}
                </Text>
                <View style={styles.speechBubbleTriangle} />
              </View>
            )}
            
            {/* Baddie Image */}
            {selectedBaddie && (
              <View style={styles.baddieImageContainer}>
                <Image 
                  source={selectedBaddie.image} 
                  style={styles.baddieImageLarge}
                  resizeMode="cover"
                />
              </View>
            )}
            
            {/* Simple Header */}
            <View style={styles.dashboardHeader}>
              <Text style={styles.dashboardTitle}>Hey {baddieName}! 👑</Text>
              <Text style={styles.dashboardSubtitle}>Your Baddie Budget Dashboard</Text>
            </View>

            {/* Financial Overview Cards */}
            <View style={styles.overviewSection}>
              <TouchableOpacity 
                style={styles.overviewCard}
                onPress={() => setEditingIncome(!editingIncome)}
              >
                <Text style={styles.cardTitle}>💰 Monthly Income (tap to edit)</Text>
                {editingIncome ? (
                  <View style={styles.editableIncomeContainer}>
                    <View style={styles.editableIncomeRow}>
                      <Text style={styles.editableLabel}>Allowance:</Text>
                      <TextInput
                        style={styles.editableInput}
                        value={allowanceAmount}
                        onChangeText={(value) => {
                          console.log('Allowance changed:', value);
                          const oldAmount = parseFloat(allowanceAmount) || 0;
                          const newAmount = parseFloat(value) || 0;
                          setAllowanceAmount(value);
                          saveAllowanceAmount(value);
                          if (newAmount > oldAmount && value.length > 0) {
                            showSpeechBubble("Yasss Baddie! 💅");
                          }
                        }}
                        keyboardType="number-pad"
                        placeholder="0"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                      />
                    </View>
                    <View style={styles.editableIncomeRow}>
                      <Text style={styles.editableLabel}>Job Income:</Text>
                      <TextInput
                        style={styles.editableInput}
                        value={jobAmount}
                        onChangeText={(value) => {
                          const oldAmount = parseFloat(jobAmount) || 0;
                          const newAmount = parseFloat(value) || 0;
                          setJobAmount(value);
                          saveJobAmount(value);
                          if (newAmount > oldAmount && newAmount > 0) {
                            showSpeechBubble("Yasss Baddie! 💅");
                          }
                        }}
                        keyboardType="number-pad"
                        placeholder="0"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                      />
                    </View>
                  </View>
                ) : (
                  <>
                    <Text style={styles.cardAmount}>${totalIncome.toFixed(2)}</Text>
                    <Text style={styles.cardSubtext}>
                      {allowanceAmount && `Allowance: $${allowanceAmount}`}
                      {allowanceAmount && jobAmount && ' + '}
                      {jobAmount && `Job: $${jobAmount}`}
                    </Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.overviewCard}
                onPress={() => setEditingSpending(!editingSpending)}
              >
                <Text style={styles.cardTitle}>💳 Current Spending (tap to edit)</Text>
                {editingSpending ? (
                  <TextInput
                    style={styles.editableAmountInput}
                    value={spendingAmount}
                    onChangeText={(value) => {
                      const oldAmount = parseFloat(spendingAmount) || 0;
                      const newAmount = parseFloat(value) || 0;
                      setSpendingAmount(value);
                      if (newAmount > oldAmount && newAmount > 0) {
                        showSpeechBubble("Yasss Baddie! 💅");
                      }
                    }}
                    keyboardType="number-pad"
                    placeholder="0"
                    placeholderTextColor="rgba(255, 255, 255, 0.6)"
                  />
                ) : (
                  <>
                    <Text style={styles.cardAmount}>${totalSpending.toFixed(2)}</Text>
                    <Text style={styles.cardSubtext}>Available to spend</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.overviewCard}
                onPress={() => setEditingSavings(!editingSavings)}
              >
                <Text style={styles.cardTitle}>💎 Current Savings (tap to edit)</Text>
                {editingSavings ? (
                  <TextInput
                    style={styles.editableAmountInput}
                    value={savingsAmount}
                    onChangeText={(value) => {
                      const oldAmount = parseFloat(savingsAmount) || 0;
                      const newAmount = parseFloat(value) || 0;
                      setSavingsAmount(value);
                      if (newAmount > oldAmount && newAmount > 0) {
                        showSpeechBubble("Yasss Baddie! 💅");
                      }
                    }}
                    keyboardType="number-pad"
                    placeholder="0"
                    placeholderTextColor="rgba(255, 255, 255, 0.6)"
                  />
                ) : (
                  <>
                    <Text style={styles.cardAmount}>${totalSavings.toFixed(2)}</Text>
                    <Text style={styles.cardSubtext}>Money saved up</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* Budget Projection */}
            <View style={styles.projectionSection}>
              <Text style={styles.sectionTitle}>📊 Monthly Budget Projection</Text>
              <View style={styles.projectionCard}>
                <View style={styles.projectionRow}>
                  <Text style={styles.projectionLabel}>Monthly Income:</Text>
                  <Text style={styles.projectionAmount}>+${totalIncome.toFixed(2)}</Text>
                </View>
                <View style={styles.projectionRow}>
                  <Text style={styles.projectionLabel}>Planned Spending:</Text>
                  <Text style={[styles.projectionAmount, {color: '#FF6B6B'}]}>-${totalBudgetAllocated.toFixed(2)}</Text>
                </View>
                <View style={[styles.projectionRow, styles.projectionTotal]}>
                  <Text style={styles.projectionTotalLabel}>Monthly Savings:</Text>
                  <Text style={[styles.projectionAmount, {color: projectedSavings >= 0 ? '#FFD700' : '#FF6B6B'}]}>
                    ${projectedSavings.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Budget Categories */}
            <View style={styles.budgetSection}>
              <Text style={styles.sectionTitle}>💅 Your Budget Categories</Text>
              <Text style={styles.sectionSubtext}>Budget vs. Actual Spending</Text>
              
              {/* Log Purchase Button */}
              <TouchableOpacity 
                style={styles.logPurchaseMainButton}
                onPress={() => setShowLogPurchase(true)}
              >
                <Text style={styles.logPurchaseMainButtonText}>🛍️ Log a Purchase</Text>
              </TouchableOpacity>
              
              {userCategories.map((category, index) => {
                const budgetAmount = parseFloat(budgetAllocations[category.id]) || 0;
                const actualAmount = parseFloat(actualSpending[category.id]) || 0;
                const isOverBudget = actualAmount > budgetAmount;
                const remainingInCategory = budgetAmount - actualAmount;
                
                return (
                  <View key={category.id} style={styles.budgetCategoryItem}>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryLabel}>{category.label}</Text>
                      <Text style={styles.categoryType}>
                        {category.essential ? 'Essential' : 'Lifestyle'}
                      </Text>
                    </View>
                    
                    <View style={styles.categoryAmounts}>
                      <View style={styles.budgetVsActual}>
                        <View style={styles.amountRow}>
                          <Text style={styles.amountLabel}>Budget:</Text>
                          <View style={styles.categoryBudgetInput}>
                            <Text style={styles.dollarSignSmall}>$</Text>
                            <TextInput
                              style={styles.budgetInput}
                              placeholder="0"
                              placeholderTextColor="rgba(255, 255, 255, 0.6)"
                              value={budgetAllocations[category.id] || ''}
                              onChangeText={(amount) => handleBudgetChange(category.id, amount)}
                              keyboardType="number-pad"
                              returnKeyType="done"
                            />
                          </View>
                        </View>
                        
                        <View style={styles.amountRow}>
                          <Text style={styles.amountLabel}>Spent:</Text>
                          <Text style={[styles.actualAmount, isOverBudget && styles.overBudgetAmount]}>
                            ${actualAmount.toFixed(2)}
                          </Text>
                        </View>
                        
                        {budgetAmount > 0 && (
                          <View style={styles.amountRow}>
                            <Text style={styles.amountLabel}>
                              {remainingInCategory >= 0 ? 'Left:' : 'Over:'}
                            </Text>
                            <Text style={[styles.remainingAmount, remainingInCategory < 0 && styles.overBudgetAmount]}>
                              ${Math.abs(remainingInCategory).toFixed(2)}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>

                    <TouchableOpacity 
                      style={styles.deleteCategoryButton}
                      onPress={() => confirmDelete(category.id)}
                    >
                      <Text style={styles.deleteCategoryText}>×</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}

              {/* Log Purchase Modal */}
              {showLogPurchase && (
                <View style={styles.logPurchaseModal}>
                  <View style={styles.logPurchaseContent}>
                    <Text style={styles.logPurchaseTitle}>Log a Purchase 🛍️</Text>
                    
                    <View style={styles.logPurchaseForm}>
                      <Text style={styles.formLabel}>Amount:</Text>
                      <View style={styles.purchaseAmountInput}>
                        <Text style={styles.dollarSignSmall}>$</Text>
                        <TextInput
                          style={styles.purchaseInput}
                          placeholder="0.00"
                          placeholderTextColor="rgba(255, 255, 255, 0.6)"
                          value={purchaseAmount}
                          onChangeText={setPurchaseAmount}
                          keyboardType="number-pad"
                        />
                      </View>
                      
                      <Text style={styles.formLabel}>Category:</Text>
                      <View style={styles.categoryPicker}>
                        {userCategories.map(category => (
                          <TouchableOpacity
                            key={category.id}
                            style={[
                              styles.categoryOption,
                              purchaseCategory === category.id && styles.selectedCategory
                            ]}
                            onPress={() => setPurchaseCategory(category.id)}
                          >
                            <Text style={[
                              styles.categoryOptionText,
                              purchaseCategory === category.id && styles.selectedCategoryText
                            ]}>
                              {category.label}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                      
                      <Text style={styles.formLabel}>Description (optional):</Text>
                      <TextInput
                        style={styles.descriptionInput}
                        placeholder="What did you buy?"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                        value={purchaseDescription}
                        onChangeText={setPurchaseDescription}
                        multiline
                      />
                    </View>
                    
                    <View style={styles.logPurchaseButtons}>
                      <TouchableOpacity 
                        style={[styles.addButton, {opacity: purchaseAmount && purchaseCategory ? 1 : 0.5}]}
                        onPress={logPurchase}
                        disabled={!purchaseAmount || !purchaseCategory}
                      >
                        <Text style={styles.addButtonText}>Log Purchase</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.cancelButton} 
                        onPress={() => {
                          setShowLogPurchase(false);
                          setPurchaseAmount('');
                          setPurchaseCategory('');
                          setPurchaseDescription('');
                        }}
                      >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}

              {/* Delete Category Confirmation Modal */}
              {categoryToDelete && (
                <View style={styles.logPurchaseModal}>
                  <View style={styles.logPurchaseContent}>
                    <Text style={styles.logPurchaseTitle}>Delete Category? 🗑️</Text>
                    <Text style={styles.deleteConfirmText}>
                      Are you sure you want to delete this category? This will remove all budget data and spending history for this category.
                    </Text>
                    <Text style={styles.deleteCategoryName}>
                      {userCategories.find(cat => cat.id === categoryToDelete)?.label}
                    </Text>
                    
                    <View style={styles.logPurchaseButtons}>
                      <TouchableOpacity 
                        style={[styles.addButton, {backgroundColor: '#FF6B6B'}]}
                        onPress={() => deleteCategory(categoryToDelete)}
                      >
                        <Text style={styles.addButtonText}>Yes, Delete</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.cancelButton} 
                        onPress={() => setCategoryToDelete(null)}
                      >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}

              {/* Add Category Button */}
              {!showAddCategory ? (
                <TouchableOpacity 
                  style={styles.addCategoryButton}
                  onPress={() => setShowAddCategory(true)}
                >
                  <Text style={styles.addCategoryText}>+ Add Custom Category</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.addCategoryContainer}>
                  <TextInput
                    style={styles.newCategoryInput}
                    placeholder="Enter category name..."
                    placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    value={newCategoryName}
                    onChangeText={setNewCategoryName}
                    returnKeyType="done"
                    onSubmitEditing={addCustomCategory}
                  />
                  <View style={styles.addCategoryButtons}>
                    <TouchableOpacity style={styles.addButton} onPress={addCustomCategory}>
                      <Text style={styles.addButtonText}>Add</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.cancelButton} 
                      onPress={() => {
                        setShowAddCategory(false);
                        setNewCategoryName('');
                      }}
                    >
                      <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* Budget Summary */}
              <View style={styles.budgetSummary}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total Budget:</Text>
                  <Text style={styles.summaryAmount}>${totalBudgetAllocated.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total Spent:</Text>
                  <Text style={[styles.summaryAmount, {color: totalActualSpent > totalBudgetAllocated ? '#FF6B6B' : '#FFD700'}]}>
                    ${totalActualSpent.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Remaining Budget:</Text>
                  <Text style={[styles.summaryAmount, {color: (totalBudgetAllocated - totalActualSpent) >= 0 ? '#FFD700' : '#FF6B6B'}]}>
                    ${(totalBudgetAllocated - totalActualSpent).toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Bottom spacing */}
            <View style={{height: 50}} />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setCurrentScreen('name')}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        
        {renderBaddie('quiz')}
        
        <Text style={styles.quizTitle}>Choose Your Baddie! 👸</Text>
        <Text style={styles.quizSubtitle}>Pick the baddie that represents you best</Text>
        
        <ScrollView style={styles.baddieSelectionContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.baddieGrid}>
            {baddieOptions.map((baddie, index) => (
              <TouchableOpacity
                key={baddie.id}
                style={[
                  styles.baddieOption,
                  selectedBaddie?.id === baddie.id && styles.selectedBaddieOption
                ]}
                onPress={() => {
                  setSelectedBaddie(baddie);
                  saveBaddie(baddie);
                }}
              >
                <Image 
                  source={baddie.image} 
                  style={styles.baddieOptionImage}
                  resizeMode="contain"
                />
                {selectedBaddie?.id === baddie.id && (
                  <View style={styles.selectedIndicator}>
                    <Text style={styles.selectedIndicatorText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {selectedBaddie && (
          <View style={styles.selectionFeedback}>
            <Text style={styles.feedbackText}>
              Perfect choice! Ready to get to know you better! ✨
            </Text>
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={() => setCurrentScreen('getToKnow')}
            >
              <Text style={styles.buttonText}>Let's Go! 💖</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF69B4',
    width: '100%',
    alignSelf: 'center',
    borderRadius: 25,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    width: '100%',
    minWidth: 374,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
    marginBottom: 40,
  },
  createButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF69B4',
    textAlign: 'center',
  },
  quizTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  quizSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectionFeedback: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  baddieContainer: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    width: '100%',
    minHeight: 200,
    justifyContent: 'center',
  },
  fullBodyBaddie: {
    alignItems: 'center',
  },
  baddieImageContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  baddieImage: {
    width: 180,
    height: 240,
    marginLeft: -20,
    marginTop: 0,
  },
  baddieNameText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
  placeholderBaddie: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 80,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: 'bold',
  },
  placeholderSubtext: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 10,
  },
  baddieLabel: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 15,
    textAlign: 'center',
  },
  baddieSelectionContainer: {
    flex: 1,
    width: '100%',
    maxHeight: 400,
  },
  baddieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  baddieOption: {
    width: '45%',
    aspectRatio: 0.8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    position: 'relative',
  },
  selectedBaddieOption: {
    borderColor: '#FFD700',
    borderWidth: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    transform: [{ scale: 1.05 }],
  },
  baddieOptionImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#FFD700',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIndicatorText: {
    color: '#FF69B4',
    fontSize: 12,
    fontWeight: 'bold',
  },
  nameInputContainer: {
    width: '100%',
    marginVertical: 30,
  },
  nameInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  nextButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginTop: 20,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.8,
  },
  progressBar: {
    width: '80%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 3,
  },
  optionsScrollView: {
    flex: 1,
    width: '100%',
    minWidth: 334,
  },
  optionsContainer: {
    gap: 15,
    paddingBottom: 20,
  },
  quizOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedQuizOption: {
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderWidth: 3,
  },
  quizOptionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  checkmark: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginTop: -20,
    marginBottom: 5,
    minWidth: 200,
    alignItems: 'center',
  },
  incomeInputContainer: {
    width: '100%',
    marginTop: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    alignItems: 'center',
  },
  inputGroup: {
    width: '100%',
    marginBottom: 15,
    alignItems: 'center',
  },
  incomeInputLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  incomeInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    width: '80%',
  },
  budgetCategoriesContainer: {
    gap: 10,
    paddingBottom: 30,
  },
  categoryHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 10,
  },
  categorySubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 15,
  },
  budgetItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  selectedBudgetItem: {
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderWidth: 3,
  },
  budgetItemText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxCheck: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
  accountBalanceContainer: {
    width: '100%',
    marginVertical: 20,
  },
  inputSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 18,
  },
  dashboardScrollView: {
    flex: 1,
  },
  dashboardContent: {
    paddingHorizontal: 20,
    paddingTop: 5,
  },
  baddieImageContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignSelf: 'center',
    marginTop: 5,
    marginBottom: 5,
    borderWidth: 3,
    borderColor: '#FFD700',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  baddieImageLarge: {
    width: 160,
    height: 220,
    marginTop: 0,
  },
  dashboardHeader: {
    alignItems: 'center',
    marginBottom: 5,
    paddingVertical: 5,
  },
  dashboardTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  dashboardSubtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontWeight: '500',
  },
  overviewSection: {
    marginBottom: 25,
  },
  overviewCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 8,
  },
  cardAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  cardSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  projectionSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  sectionSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 15,
  },
  projectionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  projectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectionLabel: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  projectionAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFD700',
  },
  projectionTotal: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
    paddingTop: 12,
    marginTop: 8,
  },
  projectionTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  projectionTotalAmount: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  budgetSection: {
    marginBottom: 25,
  },
  budgetCategoryItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 2,
  },
  categoryType: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },
  categoryBudgetInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 80,
  },
  dollarSignSmall: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginRight: 4,
  },
  budgetInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
    minWidth: 40,
  },
  addCategoryButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
    borderStyle: 'dashed',
    marginBottom: 20,
  },
  addCategoryText: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: '600',
  },
  addCategoryContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  newCategoryInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  addCategoryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  addButton: {
    backgroundColor: '#FFD700',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flex: 0.4,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FF69B4',
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flex: 0.4,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  budgetSummary: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  editableIncomeContainer: {
    width: '100%',
  },
  editableIncomeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  editableLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    flex: 1,
  },
  editableInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    minWidth: 80,
    flex: 1,
    marginLeft: 10,
  },
  editableAmountInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 24,
    color: '#FFD700',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  budgetSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  logPurchaseMainButton: {
    backgroundColor: '#FFD700',
    borderRadius: 20,
    paddingHorizontal: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  logPurchaseMainButtonText: {
    color: '#FF69B4',
    fontWeight: 'bold',
    fontSize: 18,
  },
  logPurchaseButton: {
    backgroundColor: '#FFD700',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  logPurchaseButtonText: {
    color: '#FF69B4',
    fontWeight: '600',
    fontSize: 14,
  },
  categoryAmounts: {
    minWidth: 140,
  },
  budgetVsActual: {
    alignItems: 'flex-end',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    minWidth: 140,
  },
  amountLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
    flex: 1,
  },
  actualAmount: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600',
  },
  remainingAmount: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600',
  },
  overBudgetAmount: {
    color: '#FF6B6B',
  },
  logPurchaseModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  logPurchaseContent: {
    backgroundColor: '#FF69B4',
    borderRadius: 20,
    padding: 25,
    width: '90%',
    maxWidth: 400,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  logPurchaseTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  logPurchaseForm: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
  },
  purchaseAmountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  purchaseInput: {
    flex: 1,
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  categoryPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 5,
  },
  selectedCategory: {
    backgroundColor: '#FFD700',
  },
  categoryOptionText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#FF69B4',
    fontWeight: '700',
  },
  descriptionInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#FFFFFF',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  logPurchaseButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  deleteCategoryButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteCategoryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  deleteConfirmText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22,
  },
  deleteCategoryName: {
    fontSize: 18,
    color: '#FFD700',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  speechBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: 'center',
    alignSelf: 'center',
    marginHorizontal: 30,
    marginTop: 0,
    marginBottom: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 10,
    zIndex: 10,
    borderWidth: 2,
    borderColor: '#FFD700',
    maxWidth: 250,
  },
  speechBubbleText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  speechBubbleTriangle: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -8,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#FFFFFF',
  },
});