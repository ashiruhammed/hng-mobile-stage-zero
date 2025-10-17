import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import {
  MoonStarIcon,
  SunIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  GithubIcon,
  LinkedinIcon,
  ExternalLinkIcon,
  CodeIcon,
  BriefcaseIcon,
  UserIcon,
  AwardIcon,
  DownloadIcon,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { ScrollView, View, Linking, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SCREEN_OPTIONS = {
  title: 'Ashiru Hammed - Portfolio',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();

  const iconColor = colorScheme === 'light' ? 'black' : 'white';

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <ScrollView className="flex-1 bg-background">
        <SafeAreaView className="mt-8 px-6 py-8">
          <View className="mb-8 items-center">
            <View className="mb-6 h-32 w-32 items-center justify-center rounded-full border-2 border-primary/20 bg-gradient-to-br from-primary/20 to-primary/5">
              <UserIcon size={64} className="text-primary" color={iconColor} />
            </View>
            <Text className="mb-2 text-3xl font-bold text-foreground">Ashiru Hammed</Text>
            <Text className="mb-2 text-lg text-muted-foreground">Senior Frontend Engineer</Text>
            <Text className="mb-6 max-w-xs text-center text-sm text-muted-foreground">
              4+ years building scalable mobile & web applications
            </Text>
            <View className="mb-4 flex-row gap-3">
              <TouchableOpacity
                onPress={() => Linking.openURL('tel:+2349131200194')}
                className="flex-row items-center gap-2 rounded-full bg-primary px-4 py-3 shadow-lg">
                <PhoneIcon
                  size={16}
                  className="text-primary-foreground"
                  color={colorScheme === 'light' ? 'white' : 'black'}
                />
                <Text className="font-medium text-primary-foreground">Call</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => Linking.openURL('mailto:hammedashiru89@gmail.com')}
                className="flex-row items-center gap-2 rounded-full bg-primary px-4 py-3 shadow-lg">
                <MailIcon
                  size={16}
                  className="text-primary-foreground"
                  color={colorScheme === 'light' ? 'white' : 'black'}
                />
                <Text className="font-medium text-primary-foreground">Email</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  'https://docs.google.com/document/d/1P7OMm96TQvmoAg70fKj0Vd_-Z532jd-9wWbAabuazmw/edit?usp=sharing'
                )
              }
              className="flex-row items-center gap-2 rounded-full bg-secondary px-6 py-3">
              <DownloadIcon size={16} className="text-secondary-foreground" color={iconColor} />
              <Text className="font-medium text-secondary-foreground">Download Resume</Text>
            </TouchableOpacity>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <UserIcon size={24} className="text-primary" color={iconColor} />
              <Text className="text-2xl font-bold text-foreground">About</Text>
            </View>
            <View className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <Text className="leading-6 text-foreground">
                Senior Mobile Engineer with 4+ years of experience building fast, scalable, and
                user-centric cross-platform applications using React Native, TypeScript, and
                Next.js. Proven success leading end-to-end mobile and web development—delivering
                production-grade applications with secure API integrations, CI/CD pipelines, smooth
                animations, and offline capabilities.
              </Text>
              <Text className="mt-4 leading-6 text-foreground">
                Expert in architecting reusable components, optimizing performance, and
                collaborating across design, backend, and product teams to deliver seamless user
                experiences for both Android and iOS platforms. Adept at transforming ideas into
                high-performing apps used by thousands of users globally.
              </Text>
            </View>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <CodeIcon size={24} className="text-primary" />
              <Text className="text-2xl font-bold text-foreground">Skills</Text>
            </View>
            <View className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <View className="flex-row flex-wrap gap-2">
                {[
                  'React Native',
                  'TypeScript',
                  'JavaScript',
                  'Next.js',
                  'Tailwind CSS',
                  'Expo',
                  'Zustand',
                  'React Query',
                  'Firebase',
                  'REST APIs',
                  'Node.js',
                  'GitHub Actions',
                  'Fastlane',
                  'AWS',
                  'CI/CD',
                  'Accessibility',
                  'SEO',
                  'UI/UX',
                  'Agile',
                  'Jest',
                  'Reanimated',
                  'Native Base',
                  'Nest JS',
                  'Astro',
                  'Tanstack Query',
                  'WordPress',
                  'Shopify',
                ].map((skill, index) => (
                  <View key={index} className="rounded-lg bg-primary/10 px-3 py-2">
                    <Text className="text-sm font-medium text-primary">{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <BriefcaseIcon size={24} className="text-primary" color={iconColor} />
              <Text className="text-2xl font-bold text-foreground">Experience</Text>
            </View>
            <View className="gap-4">
              {[
                {
                  title: 'Frontend Mobile Developer',
                  company: 'EatnVibe',
                  period: 'Aug 2024 - Jul 2025',
                  description:
                    'Lead architecture and development of social food discovery app using React Native (Typescript) for Android and IOS. Implemented deep linking, push notifications, and smooth animations via React Navigation and Reanimated. Improved app performance by 40% using lazy loading, caching and code-splitting.',
                },
                {
                  title: 'Frontend Developer',
                  company: 'Giftoria (Contract)',
                  period: 'May 2025 - Jul 2025',
                  description:
                    'Developed Giftoria, a three-in-one web application(Customer, Cashier and Admin) for managing and purchasing gift cards. Built the entire frontend using Nextjs and TailwindCSS, ensuring a responsive and modern UI.',
                },
                {
                  title: 'Frontend Mobile Developer',
                  company: 'Herpro (Contract)',
                  period: 'Jun 2025 - September',
                  description:
                    'Spearheaded mobile development for multi-role commerce platform (vendor, riders, customers). Built robust order tracking and inventory management systems using React Native, Zustand, and MMKV for offline sync.',
                },
              ].map((exp, index) => (
                <View key={index} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <Text className="mb-1 text-lg font-bold text-foreground">{exp.title}</Text>
                  <Text className="mb-2 font-semibold text-primary">{exp.company}</Text>
                  <Text className="mb-3 text-sm text-muted-foreground">{exp.period}</Text>
                  <Text className="leading-5 text-foreground">{exp.description}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <AwardIcon size={24} className="text-primary" color={iconColor} />
              <Text className="text-2xl font-bold text-foreground">Projects</Text>
            </View>
            <View className="gap-4">
              {[
                {
                  name: 'SwapGo',
                  description:
                    'Real-time file sharing app built with React Native using sockets for device-to-device transfers.',
                  tech: 'React Native, WebSockets, Real-time Communication',
                },
                {
                  name: 'Plugtent',
                  description:
                    'Influencer marketing platform with Dockerized frontend and CI/CD pipelines for scalable deployment.',
                  tech: 'Next.js, Docker, CI/CD, Influencer Marketing',
                },
              ].map((project, index) => (
                <View key={index} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <Text className="mb-2 text-lg font-bold text-foreground">{project.name}</Text>
                  <Text className="mb-3 leading-5 text-foreground">{project.description}</Text>
                  <Text className="text-sm text-muted-foreground">{project.tech}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <MailIcon size={24} className="text-primary" color={iconColor} />
              <Text className="text-2xl font-bold text-foreground">Contact</Text>
            </View>
            <View className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <View className="gap-4">
                <TouchableOpacity
                  onPress={() => Linking.openURL('tel:+2349131200194')}
                  className="flex-row items-center gap-3">
                  <PhoneIcon size={24} className="text-primary" color={iconColor} />
                  <Text className="flex-1 text-foreground">+234 913 120 0194</Text>
                  <ExternalLinkIcon size={16} color={iconColor} className="text-muted-foreground" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => Linking.openURL('mailto:hammedashiru89@gmail.com')}
                  className="flex-row items-center gap-3">
                  <MailIcon size={20} className="text-primary" color={iconColor} />
                  <Text className="flex-1 text-foreground">hammedashiru89@gmail.com</Text>
                  <ExternalLinkIcon color={iconColor} size={16} className="text-muted-foreground" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => Linking.openURL('https://linkedin.com/in/ashiru-hammed')}
                  className="flex-row items-center gap-3">
                  <LinkedinIcon size={20} className="text-primary" color={iconColor} />
                  <Text className="flex-1 text-foreground">LinkedIn Profile</Text>
                  <ExternalLinkIcon color={iconColor} size={16} className="text-muted-foreground" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => Linking.openURL('https://github.com/ashiru-hammed')}
                  className="flex-row items-center gap-3">
                  <GithubIcon size={20} color={iconColor} className="text-primary" />
                  <Text className="flex-1 text-foreground">GitHub Profile</Text>
                  <ExternalLinkIcon color={iconColor} size={16} className="text-muted-foreground" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="mb-8">
            <View className="mb-4 flex-row items-center gap-2">
              <AwardIcon size={24} className="text-primary" color={iconColor} />
              <Text className="text-2xl font-bold text-foreground">Education</Text>
            </View>
            <View className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <Text className="mb-1 text-lg font-bold text-foreground">
                Bachelor of Science in Computer Science
              </Text>
              <Text className="font-semibold text-primary">
                Lagos State University, Ojo, Lagos State
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
