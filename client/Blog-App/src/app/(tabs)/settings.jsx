import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function SettingsScreen() {
  const [username, setUsername] = useState('Reader 👋');
  const [email] = useState('you@example.com'); 

  // Modal states for inputs
  const [modalType, setModalType] = useState<'username' | 'password' | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [secondaryValue, setSecondaryValue] = useState('');

  const openModal = (type: 'username' | 'password') => {
    setModalType(type);
    setInputValue('');
    setSecondaryValue('');
  };

  const handleSaveChanges = () => {
    if (modalType === 'username' && inputValue.trim()) {
      setUsername(inputValue);
    }
    setModalType(null);
  };

  const handleLogout = () => {
    console.log('Logging out user...');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile/Avatar Space */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: '' }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editAvatarBadge}>
              <Text style={styles.editAvatarText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.usernameText}>{username}</Text>
          <Text style={styles.emailText}>{email}</Text>
        </View>

        {/* Account Settings Options */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Account Security</Text>
          
          <TouchableOpacity style={styles.settingsRow} onPress={() => openModal('username')}>
            <View>
              <Text style={styles.rowTitle}>Change Username</Text>
              <Text style={styles.rowSubtitle}>Modify your public display name</Text>
            </View>
            <Text style={styles.chevron}>&gt;</Text>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.settingsRow} onPress={() => openModal('password')}>
            <View>
              <Text style={styles.rowTitle}>Change Password</Text>
              <Text style={styles.rowSubtitle}>Update your security credentials</Text>
            </View>
            <Text style={styles.chevron}>&gt;</Text>
          </TouchableOpacity>
        </View>

        {/* Support Section for UI Richness */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Preferences</Text>
          <View style={styles.settingsRow}>
            <View>
              <Text style={styles.rowTitle}>Push Notifications</Text>
              <Text style={styles.rowSubtitle}>Stay updated on fresh articles</Text>
            </View>
            <Text style={styles.statusText}>Enabled</Text>
          </View>
        </View>

        {/* Danger Zone / Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Reusable Sheet/Modal for changing details */}
      <Modal visible={modalType !== null} animationType="slide" transparent>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'username' ? 'Update Username' : 'Update Password'}
              </Text>
              <TouchableOpacity onPress={() => setModalType(null)}>
                <Text style={styles.modalCloseText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            {modalType === 'username' ? (
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>New Username</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter new username"
                  placeholderTextColor="#64748b"
                  value={inputValue}
                  onChangeText={setInputValue}
                  autoFocus
                />
              </View>
            ) : (
              <View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>New Password</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#64748b"
                    secureTextEntry
                    value={inputValue}
                    onChangeText={setInputValue}
                    autoFocus
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Confirm New Password</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#64748b"
                    secureTextEntry
                    value={secondaryValue}
                    onChangeText={setSecondaryValue}
                  />
                </View>
              </View>
            )}

            <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', 
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    flexGrow: 1,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 36,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#6366f1',
  },
  editAvatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#6366f1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0f172a',
  },
  editAvatarText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  usernameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 4,
  },
  emailText: {
    fontSize: 14,
    color: '#64748b',
  },
  sectionContainer: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 24,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6366f1',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginVertical: 12,
    paddingHorizontal: 4,
  },
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#334155',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 13,
    color: '#94a3b8',
  },
  chevron: {
    color: '#475569',
    fontSize: 18,
    fontWeight: '600',
  },
  statusText: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#1e293b',
    borderColor: '#ef4444',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  logoutButtonText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '700',
  },
  /* Modal Overlay Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderColor: '#334155',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  modalCloseText: {
    color: '#94a3b8',
    fontSize: 15,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  saveButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});