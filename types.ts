
export interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  isPositive: boolean;
  bgColor: string;
}

export interface NotificationItem {
  id: string;
  icon: string;
  title: string;
  time: string;
}

export interface ActivityItem {
  id: string;
  userImage: string;
  title: string;
  time: string;
}

export interface ContactItem {
  id: string;
  name: string;
  image: string;
}

export interface WebsiteTraffic {
  name: string;
  value: number;
}
