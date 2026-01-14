import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import Auth from '../components/Auth'
import { View } from 'react-native'

export default function AuthScreen({ navigation }) {
  const [session, setSession] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
  }, [])

  useEffect(() => {
    if (session != null && session?.user != null) {
      navigation.navigate("SecondPage")
    }
  }, [])

  return (
    <View>
      <Auth />
    </View>
  )
}