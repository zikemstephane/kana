import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  exact?: boolean;
  roles?: string[];
  children?: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() open = true;

  constructor(public auth: AuthService) {}

  navItems: NavItem[] = [
  {
    label: 'Dashboard',
    icon: 'bi-speedometer2',
    route: '/dashboard',
    exact: true
  },
  {
    label: 'Statistics',
    icon: 'bi-graph-up',
    route: '/stats',
    roles: ['Admin', 'admin']
  },
  {
    label: 'Activities',
    icon: 'bi-bicycle',
    route: '/activities',
    children: [
      {
        label: 'Activity List',
        icon: 'bi-bicycle',
        route: '/activities',
        exact: true
      },
      {
        label: 'Categories',
        icon: 'bi-tags',
        route: '/activities/categories'
      }
    ]
  },
  {
    label: 'Schedules',
    icon: 'bi-calendar3',
    route: '/schedules'
  },
  {
    label: 'Bookings',
    icon: 'bi-ticket-perforated',
    route: '/bookings'
  },
  {
    label: 'Reviews',
    icon: 'bi-star-fill',
    route: '/reviews'
  },
  {
    label: 'Destinations',
    icon: 'bi-globe-americas',
    route: '/destinations',
    children: [
      {
        label: 'All Destinations',
        icon: 'bi-map',
        route: '/destinations',
        exact: true
      },
      {
        label: 'Countries',
        icon: 'bi-flag',
        route: '/destinations/countries'
      },
      {
        label: 'Cities',
        icon: 'bi-buildings',
        route: '/destinations/cities'
      }
    ]
  },
  {
    label: 'Hotels',
    icon: 'bi-building',
    route: '/hotels',
    children: [
      {
        label: 'Hotels',
        icon: 'bi-building',
        route: '/hotels',
        exact: true
      },
      {
        label: 'Tourist Destinations',
        icon: 'bi-geo-alt',
        route: '/hotels/destinations'
      },
      {
        label: 'Hotel Bookings',
        icon: 'bi-calendar-check',
        route: '/hotels/bookings'
      }
    ]
  },
  {
    label: 'Users',
    icon: 'bi-people',
    route: '/users',
    roles: ['Admin', 'admin']
  }
];

  expandedMenus: Set<string> = new Set();

  toggleMenu(label: string) {
    if (this.expandedMenus.has(label)) this.expandedMenus.delete(label);
    else this.expandedMenus.add(label);
  }

  isExpanded(label: string) { return this.expandedMenus.has(label); }

  canSee(item: NavItem): boolean {
    if (!item.roles) return true;
    const roleName = this.auth.currentUser()?.role_name || '';
    return item.roles.includes(roleName);
  }
}
