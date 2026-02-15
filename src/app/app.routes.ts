// app.routes.ts (or wherever your routes are defined)
import { Routes } from '@angular/router';
import { HotelListComponent } from './hotel-list/hotel-list.component';
import { HomeComponent } from './home/home.component';
import { AssetDetailsComponent } from './asset-details/asset-details.component';
import { UsersListComponent } from './users-list/users-list.component';
import { RoomTypeListComponent } from './room-type-list/room-type-list.component';
import { RoomListComponent } from './room-list/room-list.component';
import { AddCategoryComponent } from './add-category/add-category.component';
import { AddSupplierComponent } from './add-supplier/add-supplier.component';
import { AddUserComponent } from './add-user/add-user.component';
import { AddAssetsComponent } from './add-assets/add-assets.component';
import { BookingsListComponent } from './booking-list/bookings-list.component';
import { PaymentListComponent } from './payment-list/payment-list.component';
import { ReviewListComponent } from './review-list/review-list.component';
import { AddLocationComponent } from './add-location/add-location.component';
import { AuthGuard } from './auth.guard'; // Import the guard

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [] // Protect this route
  },
  {
    path: 'hotelList',
    component: HotelListComponent,
    canActivate: [],
    data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'assetDetails',
    component: AssetDetailsComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'userList',
    component: UsersListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'roomTypeList',
    component: RoomTypeListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'roomList',
    component: RoomListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'reviewList',
    component: ReviewListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'addCategory',
    component: AddCategoryComponent,
    canActivate: [],
     data: { roles: ['ADMIN'] }
  },
  {
    path: 'addSupplier',
    component: AddSupplierComponent,
    canActivate: [],
    data: { roles: ['ADMIN'] }
  },
  {
    path: 'addUser',
    component: AddUserComponent,
    canActivate: [],
    data: { roles: ['ADMIN'] }
  },
  {
    path: 'addAssets',
    component: AddAssetsComponent,
    canActivate: [],
    data: { roles: ['ADMIN'] }
  },
  {
    path: 'bookingsList',
    component: BookingsListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'paymentsList',
    component: PaymentListComponent,
    canActivate: [],
     data: { roles: ['ADMIN', 'USER'] }
  },
  {
    path: 'addLocation',
    component: AddLocationComponent,
    canActivate: [],
    data: { roles: ['ADMIN'] }
  },
  {
    path: '**', // Wildcard route for unmatched paths
    redirectTo: '/login', // Redirect to login if not authenticated
    pathMatch: 'full'
  }
];