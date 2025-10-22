// Initialize Lucide icons
lucide.createIcons();

const {
  useState,
  useEffect,
  useRef
} = React;

// Import all Lucide icons we need
const Icon = ({ name, ...props }) => {
  const iconRef = useRef(null);
  
  useEffect(() => {
    if (iconRef.current) {
      // Lucide creates icons automatically when loaded from CDN
      // We'll handle icons through CSS classes
    }
  }, [name]);
  
  return React.createElement('i', {
    ref: iconRef,
    className: `lucide lucide-${name}`,
    ...props
  });
};

// Main App Component
function PawaSwapApp() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [authMethod, setAuthMethod] = useState('fingerprint');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [walletBalance, setWalletBalance] = useState(8000);
  const [animationProgress, setAnimationProgress] = useState(0);

  // Mock data
  const transactions = [
    { id: '1', location: 'Ring Road Central', amount: -3500, date: 'Oct 21, 2025 • 10:25 PM', ref: 'SWP1761081922820', status: 'Completed' },
    { id: '2', location: 'Ring Road Central', amount: -3500, date: 'Oct 21, 2025 • 10:25 PM', ref: 'SWP1761081908813', status: 'Completed' },
    { id: '3', location: 'Bodija Market Station', amount: -3500, date: 'Oct 21, 2025 • 10:24 PM', ref: 'SWP1761081893137', status: 'Completed' },
  ];

  const stations = [
    { 
      id: '1', 
      name: 'Bodija Market Station', 
      address: 'Bodija Market, Ibadan North, Oyo State', 
      hours: '24/7', 
      available: 15, 
      cost: 3500, 
      tags: ['e-bike', 'e-tricycle'],
      distance: '1.2 km'
    },
    { 
      id: '2', 
      name: 'UI Main Gate Hub', 
      address: 'University of Ibadan Main Gate, Ibadan', 
      hours: '6AM - 11PM', 
      available: 12, 
      cost: 3500, 
      tags: ['e-bike'],
      distance: '2.5 km'
    },
  ];

  const recentSwaps = [
    { id: '1', location: 'Agodi Gate Station', address: 'Agodi Gate, Ibadan', date: 'Oct 21, 10:14 PM', cost: 3500, distance: '55km' },
    { id: '2', location: 'Ikeja Central Station', address: 'Allen Avenue, Ikeja, Lagos', date: 'Oct 20, 3:22 PM', cost: 3500, distance: '52km' },
  ];

  const banks = [
    'Access Bank', 'First Bank', 'GTBank', 'Zenith Bank', 'UBA', 'Union Bank', 
    'OPay', 'Moniepoint', 'PalmPay'
  ];

  // Filter stations
  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    station.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Animation for authentication
  const startAuthAnimation = () => {
    setAnimationProgress(0);
    const interval = setInterval(() => {
      setAnimationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Handle battery swap
  const handleBatterySwap = () => {
    if (walletBalance < 3500) {
      alert('Insufficient Balance. Please top up your wallet to continue with battery swap.');
      return;
    }
    setShowSwapModal(false);
    setShowAuthModal(true);
    startAuthAnimation();
  };

  // Handle successful swap
  const handleSuccessfulSwap = () => {
    setShowAuthModal(false);
    setWalletBalance(walletBalance - 3500);
    setBatteryLevel(100);
    setTimeout(() => {
      setShowSuccessModal(true);
      setAnimationProgress(0);
    }, 500);
  };

  // Handle top up
  const handleTopUp = () => {
    const amount = customAmount ? parseInt(customAmount) : selectedAmount;
    if (amount > 0) {
      setWalletBalance(walletBalance + amount);
      setShowTopUpModal(false);
      setCustomAmount('');
      alert(`Success! ₦${amount} has been added to your wallet!`);
    }
  };

  // Handle withdraw
  const handleWithdraw = () => {
    const amount = parseInt(withdrawAmount);
    if (amount > 0 && amount <= walletBalance) {
      if (!selectedBank || !accountNumber) {
        alert('Error: Please fill in all bank details');
        return;
      }
      setWalletBalance(walletBalance - amount - 50);
      setShowWithdrawModal(false);
      setWithdrawAmount('');
      setSelectedBank('');
      setAccountNumber('');
      alert(`Success! ₦${amount} withdrawal request submitted!`);
    } else {
      alert('Error: Invalid amount or insufficient balance');
    }
  };

  // Header Component
  const Header = ({ showBack = false, onBackPress, title }) => {
    return React.createElement('div', { className: 'header' },
      showBack && React.createElement('button', {
        onClick: onBackPress || (() => setCurrentScreen('Home')),
        className: 'backButton'
      }, React.createElement('i', { className: 'lucide lucide-arrow-left', style: { color: '#fff', fontSize: '24px' } })),
      React.createElement('div', { className: 'headerLeft' },
        React.createElement('div', { className: 'logo' },
          React.createElement('i', { className: 'lucide lucide-zap', style: { color: '#22c55e', fontSize: '24px' } })
        ),
        React.createElement('div', null,
          React.createElement('div', { className: 'headerTitle' }, title || 'PawaSwap'),
          React.createElement('div', { className: 'headerSubtitle' }, 'Fortune Cleantech')
        )
      ),
      React.createElement('button', { className: 'notificationButton' },
        React.createElement('i', { className: 'lucide lucide-bell', style: { color: '#fff', fontSize: '24px' } }),
        React.createElement('div', { className: 'notificationDot' })
      )
    );
  };

  // Bottom Navigation
  const BottomNav = () => {
    const navItems = [
      { id: 'Home', icon: 'home', label: 'Home' },
      { id: 'Analytics', icon: 'trending-up', label: 'Analytics' },
      { id: 'Swap', icon: 'refresh-cw', label: 'Swap' },
      { id: 'Wallet', icon: 'wallet', label: 'Wallet' },
      { id: 'Profile', icon: 'user', label: 'Profile' }
    ];

    return React.createElement('div', { className: 'bottomNav' },
      navItems.map(item => 
        React.createElement('button', {
          key: item.id,
          className: `navItem ${currentScreen === item.id ? 'navItemActive' : ''}`,
          onClick: () => setCurrentScreen(item.id)
        },
          React.createElement('i', { 
            className: `lucide lucide-${item.icon}`, 
            style: { color: currentScreen === item.id ? '#047857' : '#9ca3af', fontSize: '24px' } 
          }),
          React.createElement('div', { 
            className: `navText ${currentScreen === item.id ? 'navTextActive' : ''}` 
          }, item.label)
        )
      )
    );
  };

  // Home Screen
  const HomeScreen = () => {
    return React.createElement('div', { className: 'screen' },
      React.createElement(Header),
      React.createElement('div', { className: 'content' },
        React.createElement('div', { className: 'welcomeText' }, 'Welcome back, Oluwabiyi'),
        React.createElement('div', { className: 'dateText' }, 'Tuesday, October 21, 2025'),
        
        // Battery Card
        React.createElement('div', { className: 'batteryCard' },
          React.createElement('div', { className: 'batteryLabel' }, 'Current Battery'),
          React.createElement('div', { className: 'batteryDisplay' },
            React.createElement('div', { className: 'batteryPercent' }, `${batteryLevel}%`),
            React.createElement('i', { className: 'lucide lucide-battery', style: { color: '#fff', fontSize: '40px' } })
          ),
          React.createElement('div', { className: 'batteryBar' },
            React.createElement('div', { 
              className: 'batteryBarFill', 
              style: { width: `${batteryLevel}%` } 
            })
          ),
          React.createElement('div', { className: 'batteryFooter' },
            React.createElement('div', { className: 'rangeInfo' },
              React.createElement('i', { className: 'lucide lucide-zap', style: { color: '#fff', fontSize: '16px' } }),
              React.createElement('div', { className: 'rangeText' }, `~${Math.round(batteryLevel * 0.8)} km range`)
            ),
            React.createElement('button', { 
              className: 'swapButton',
              onClick: () => setCurrentScreen('Swap')
            }, React.createElement('div', { className: 'swapButtonText' }, 'Swap Now'))
          )
        ),
        
        // Stats Cards
        React.createElement('div', { className: 'statsRow' },
          ['Total Swaps', 'Distance', 'Balance'].map((stat, index) =>
            React.createElement('div', { key: stat, className: 'statCard' },
              React.createElement('div', { 
                className: `statIcon${['Blue', 'Purple', 'Green'][index]}` 
              }, React.createElement('i', { 
                className: `lucide lucide-${['refresh-cw', 'navigation', 'wallet'][index]}`, 
                style: { color: ['#3b82f6', '#a855f7', '#22c55e'][index], fontSize: '24px' } 
              })),
              React.createElement('div', { className: 'statLabel' }, stat),
              React.createElement('div', { className: 'statValue' }, 
                ['5', '229.0km', `₦${walletBalance.toLocaleString()}`][index]
              ),
              React.createElement('div', { className: 'statSubtext' }, 
                ['this month', 'traveled', 'available'][index]
              )
            )
          )
        ),
        
        // Action Buttons
        React.createElement('div', { className: 'actionRow' },
          React.createElement('button', {
            className: 'actionButtonPrimary',
            onClick: () => setCurrentScreen('Swap')
          },
            React.createElement('i', { className: 'lucide lucide-map-pin', style: { color: '#fff', fontSize: '24px' } }),
            React.createElement('div', { className: 'actionButtonPrimaryText' }, 'Find Station'),
            React.createElement('div', { className: 'actionButtonSubtext' }, 'Locate nearby swap points')
          ),
          React.createElement('button', {
            className: 'actionButtonSecondary',
            onClick: () => setShowTopUpModal(true)
          },
            React.createElement('i', { className: 'lucide lucide-arrow-up-right', style: { color: '#fff', fontSize: '24px' } }),
            React.createElement('div', { className: 'actionButtonSecondaryText' }, 'Top Up'),
            React.createElement('div', { className: 'actionButtonSubtext' }, 'Add funds to wallet')
          )
        ),
        
        // Recent Swaps
        React.createElement('div', { className: 'sectionHeader' },
          React.createElement('div', { className: 'sectionTitle' }, 'Recent Swaps'),
          React.createElement('button', { 
            onClick: () => setCurrentScreen('Wallet')
          }, React.createElement('div', { className: 'viewAllText' }, 'View All →'))
        ),
        
        recentSwaps.map(swap =>
          React.createElement('div', { key: swap.id, className: 'swapItem' },
            React.createElement('div', { className: 'swapIcon' },
              React.createElement('i', { className: 'lucide lucide-map-pin', style: { color: '#047857', fontSize: '20px' } })
            ),
            React.createElement('div', { className: 'swapDetails' },
              React.createElement('div', { className: 'swapLocation' }, swap.location),
              React.createElement('div', { className: 'swapAddress' }, swap.address),
              React.createElement('div', { className: 'swapDate' }, swap.date)
            ),
            React.createElement('div', { className: 'swapRight' },
              React.createElement('div', { className: 'swapCost' }, `₦${swap.cost.toLocaleString()}`),
              React.createElement('div', { className: 'swapDistance' }, swap.distance)
            )
          )
        )
      )
    );
  };

  // Modal Component
  const Modal = ({ show, onClose, children }) => {
    if (!show) return null;
    
    return React.createElement('div', { 
      className: 'modalOverlay',
      onClick: onClose
    },
      React.createElement('div', { 
        className: 'modalContent',
        onClick: e => e.stopPropagation()
      }, children)
    );
  };

  // Top Up Modal
  const TopUpModal = () => {
    const paymentMethods = [
      { id: 'card', name: 'Debit/Credit Card', icon: 'credit-card' },
      { id: 'opay', name: 'OPay', icon: 'dollar-sign' },
      { id: 'bank', name: 'Bank Transfer', icon: 'building-2' }
    ];

    return React.createElement(Modal, {
      show: showTopUpModal,
      onClose: () => setShowTopUpModal(false)
    },
      React.createElement('div', { className: 'modalHeader' },
        React.createElement('div', { className: 'modalTitle' }, 'Top Up Wallet'),
        React.createElement('button', { 
          onClick: () => setShowTopUpModal(false)
        }, React.createElement('i', { className: 'lucide lucide-x', style: { color: '#1f2937', fontSize: '24px' } }))
      ),
      React.createElement('div', { className: 'modalSectionTitle' }, 'Select Amount'),
      React.createElement('div', { className: 'amountGrid' },
        [500, 1000, 2000, 5000].map(amount =>
          React.createElement('button', {
            key: amount,
            className: `amountButton ${selectedAmount === amount ? 'amountButtonActive' : ''}`,
            onClick: () => {
              setSelectedAmount(amount);
              setCustomAmount('');
            }
          }, React.createElement('div', {
            className: `amountText ${selectedAmount === amount ? 'amountTextActive' : ''}`
          }, `₦${amount}`))
        )
      ),
      React.createElement('input', {
        className: 'customAmountInput',
        placeholder: 'Or enter custom amount',
        type: 'number',
        value: customAmount,
        onChange: (e) => {
          setCustomAmount(e.target.value);
          setSelectedAmount(null);
        }
      }),
      React.createElement('div', { className: 'modalSectionTitle' }, 'Payment Method'),
      paymentMethods.map(method =>
        React.createElement('button', {
          key: method.id,
          className: `paymentOption ${selectedPaymentMethod === method.id ? 'paymentOptionActive' : ''}`,
          onClick: () => setSelectedPaymentMethod(method.id)
        },
          React.createElement('i', { className: `lucide lucide-${method.icon}`, style: { color: '#047857', fontSize: '20px' } }),
          React.createElement('div', { className: 'paymentOptionText' }, method.name),
          selectedPaymentMethod === method.id && 
            React.createElement('i', { className: 'lucide lucide-check-circle-2', style: { color: '#047857', fontSize: '20px' } })
        )
      ),
      React.createElement('button', {
        className: 'modalButton',
        onClick: handleTopUp
      }, React.createElement('div', { className: 'modalButtonText' },
        `Top Up ₦${customAmount || selectedAmount || 0}`
      ))
    );
  };

  // Main render
  return React.createElement('div', { className: 'container' },
    currentScreen === 'Home' && React.createElement(HomeScreen),
    React.createElement(BottomNav),
    React.createElement(TopUpModal)
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(PawaSwapApp));