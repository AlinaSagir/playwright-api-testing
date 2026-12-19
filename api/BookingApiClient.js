export class BookingApiClient {
    constructor(request) {
        this.request = request;
    }

    async createToken(username = 'admin', password = 'password123') {
        return await this.request.post('/auth', {
            data: { username, password },
        });
    }

    async createBooking(bookingData) {
        return await this.request.post('/booking', { 
            data: bookingData,
        });
    }

    async getBookingById(id) {
        return await this.request.get(`/booking/${id}`)
    }

    async updateBooking(id, bookingData, token) {
        return await this.request.put(`/booking/${id}`, { 
            headers: { Cookie: `token=${token}`},
            data: bookingData,
        });
    }
    async partialUpdateBooking(id, partialData, token) {
        return await this.request.patch(`/booking/${id}`, { 
            headers: { Cookie: `token=${token}`},
            data: partialData,
        })
    }

    async deleteBooking(id, token) {
        return await this.request.delete(`/booking/${id}`, { 
            headers: { Cookie: `token=${token}` },
        });
    }
}   