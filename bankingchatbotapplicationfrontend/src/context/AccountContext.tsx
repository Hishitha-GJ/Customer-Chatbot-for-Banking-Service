import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { toast } from 'react-toastify';
import { accountService } from '../services/accountService';
import type { Account } from '../types/accountTypes';

interface AccountContextType {
  accounts: Account[];
  selectedAccount: Account | null;
  isLoading: boolean;
  selectAccount: (account: Account) => void;
  refreshAccounts: () => Promise<void>;
  updateAccountBalance: (accountId: number, newBalance: number) => void;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const useAccountContext = () => {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error('useAccountContext must be used within an AccountProvider');
  }
  return context;
};

interface AccountProviderProps {
  children: ReactNode;
}

export const AccountProvider = ({ children }: AccountProviderProps) => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccounts = async () => {
    setIsLoading(true);
    try {
      const data = await accountService.getAccounts();
      setAccounts(data);
      
      // Auto-select first account if none selected or if selected account no longer exists
      if (data.length > 0) {
        if (!selectedAccount || !data.find(acc => acc.Id === selectedAccount.Id)) {
          setSelectedAccount(data[0]);
        } else {
          // Update selected account with fresh data
          const updatedSelectedAccount = data.find(acc => acc.Id === selectedAccount.Id);
          if (updatedSelectedAccount) {
            setSelectedAccount(updatedSelectedAccount);
          }
        }
      } else {
        setSelectedAccount(null);
      }
    } catch (error: any) {
      toast.error('Failed to fetch accounts');
      setAccounts([]);
      setSelectedAccount(null);
    } finally {
      setIsLoading(false);
    }
  };

  const selectAccount = (account: Account) => {
    setSelectedAccount(account);
  };

  const updateAccountBalance = (accountId: number, newBalance: number) => {
    setAccounts(prevAccounts => 
      prevAccounts.map(account => 
        account.Id === accountId 
          ? { ...account, Balance: newBalance }
          : account
      )
    );
    
    if (selectedAccount && selectedAccount.Id === accountId) {
      setSelectedAccount(prev => prev ? { ...prev, Balance: newBalance } : null);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const value: AccountContextType = {
    accounts,
    selectedAccount,
    isLoading,
    selectAccount,
    refreshAccounts: fetchAccounts,
    updateAccountBalance,
  };

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
};